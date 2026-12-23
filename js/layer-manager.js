/**
 * MapLibre GeoJSON layer manager: loading, styling, visibility, opacity, filtering, and bounds.
 */

import { renderLegends } from "./legend.js";
import { showToast } from "./notifications.js";

export function computeGeoJsonBounds(geojson) {
  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;

  const extendCoord = (coord) => {
    if (!Array.isArray(coord) || coord.length < 2) return;
    const [lng, lat] = coord;
    if (typeof lng === "number" && typeof lat === "number") {
      if (lng < minLng) minLng = lng;
      if (lat < minLat) minLat = lat;
      if (lng > maxLng) maxLng = lng;
      if (lat > maxLat) maxLat = lat;
    }
  };

  const walkCoords = (coords) => {
    if (!Array.isArray(coords) || coords.length === 0) return;
    if (typeof coords[0] === "number") {
      extendCoord(coords);
    } else {
      for (const item of coords) walkCoords(item);
    }
  };

  for (const feature of geojson?.features || []) {
    if (feature?.geometry?.coordinates) {
      walkCoords(feature.geometry.coordinates);
    }
  }

  if (!Number.isFinite(minLng)) return null;
  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}

function buildColorExpression(style) {
  if (!style || style.mode !== "categorized" || !style.categories?.length) {
    return style?.color || "#3b82f6";
  }
  const expr = ["match", ["get", style.property]];
  for (const cat of style.categories) {
    expr.push(cat.value, cat.color);
  }
  expr.push(style.defaultColor || "#94a3b8");
  return expr;
}

function buildLineWidthExpression(style) {
  if (style?.lineWidthProperty === "strahler" || style?.lineWidthProperty === "ORDER") {
    return [
      "match",
      ["get", style.lineWidthProperty],
      1, 1.0,
      2, 1.6,
      3, 2.2,
      4, 3.0,
      5, 3.8,
      1.5,
    ];
  }
  return style?.lineWidth || 2;
}

export class LayerManager {
  constructor(map, { onLayerDataLoaded } = {}) {
    this.map = map;
    this.activeLayers = new Map(); // layerId -> { asset, opacity, visible, sublayerIds, filter }
    this.dataCache = new Map(); // layerId -> GeoJSON FeatureCollection
    this.rasterPixelCache = new Map(); // layerId -> { width, height, data, bounds }
    this.rawGridCache = new Map(); // layerId -> { width, height, bounds, values, unit }
    this.selectedLayerId = null;
    this.filterActive = false;
    this.onLayerDataLoaded = onLayerDataLoaded || (() => {});

    this.mapReady = Boolean(this.map.loaded() || this.map.isStyleLoaded());
    this._readyQueue = [];
    if (!this.mapReady) {
      this.map.once("load", () => {
        this.mapReady = true;
        const queue = this._readyQueue.splice(0);
        for (const cb of queue) cb();
      });
    }
  }

  _whenMapReady(fn) {
    if (
      this.mapReady ||
      this.map.loaded() ||
      this.map.isStyleLoaded() ||
      (this.map.getStyle()?.layers?.length ?? 0) > 0
    ) {
      this.mapReady = true;
      fn();
    } else {
      this._readyQueue.push(fn);
    }
  }

  setFilterActive(isActive) {
    this.filterActive = Boolean(isActive);
  }

  ensureVillageOnTop() {
    const topLayers = [
      "local-layer-gp_boundaries-fill",
      "local-layer-gp_boundaries-outline",
      "local-layer-gp_boundaries-label",
      "local-layer-village_points-circle",
      "local-layer-village_points-label",
      "aoi-draw-fill",
      "aoi-draw-line",
      "aoi-draw-point",
      "aoi-draw-vertex",
    ];
    for (const id of topLayers) {
      if (this.map.getLayer(id)) {
        this.map.moveLayer(id);
      }
    }
  }

  async loadGeoJson(asset) {
    if (this.dataCache.has(asset.id)) {
      return this.dataCache.get(asset.id);
    }
    const response = await fetch(asset.url);
    if (!response.ok) {
      throw new Error(`Failed to load ${asset.url} (HTTP ${response.status})`);
    }
    const geojson = await response.json();
    this.dataCache.set(asset.id, geojson);
    this.onLayerDataLoaded(asset.id, geojson);
    return geojson;
  }

  getLayerData(layerId) {
    return this.dataCache.get(layerId) || null;
  }

  fitToFeatures(features, options = {}) {
    const bounds = computeGeoJsonBounds({ type: "FeatureCollection", features });
    if (!bounds) return;
    this.map.fitBounds(bounds, {
      padding: options.padding ?? 48,
      maxZoom: options.maxZoom ?? 13,
      duration: options.duration ?? 700,
    });
  }

  async toggleLayer(asset, visible) {
    if (!visible) {
      this.removeLayer(asset.id);
      return;
    }

    if (this.activeLayers.has(asset.id)) {
      const entry = this.activeLayers.get(asset.id);
      for (const id of entry.sublayerIds) {
        if (this.map.getLayer(id)) {
          this.map.setLayoutProperty(id, "visibility", "visible");
        }
      }
      entry.visible = true;
      this.ensureVillageOnTop();
      this.refreshInspectorAndLegend();
      return;
    }

    try {
      const sourceId = `local-source-${asset.id}`;
      const sublayerIds = [];
      const opacity = asset.opacity ?? (asset.type === "raster" ? 0.78 : 0.6);

      if (asset.type === "raster") {
        const addRasterToMap = () => {
          if (!this.map.getSource(sourceId)) {
            if (asset.cogUrl) {
              const absoluteCogUrl = new URL(asset.cogUrl, window.location.href).href;
              this.map.addSource(sourceId, {
                type: "raster",
                url: `cog://${absoluteCogUrl}`,
                tileSize: 256,
              });
            } else if (asset.tileUrl) {
              this.map.addSource(sourceId, {
                type: "raster",
                tiles: [asset.tileUrl],
                tileSize: 256,
                minzoom: asset.minzoom ?? 6,
                maxzoom: asset.maxzoom ?? 14,
              });
            } else {
              this.map.addSource(sourceId, {
                type: "image",
                url: asset.url,
                coordinates: asset.coordinates,
              });
            }
          }

          const rasterId = `local-layer-${asset.id}-raster`;
          if (!this.map.getLayer(rasterId)) {
            const firstVectorLayer = (this.map.getStyle()?.layers || []).find(
              (l) => l.id.startsWith("local-layer-") && !l.id.endsWith("-raster")
            );
            this.map.addLayer(
              {
                id: rasterId,
                type: "raster",
                source: sourceId,
                paint: {
                  "raster-opacity": opacity,
                  "raster-resampling": "nearest",
                },
              },
              firstVectorLayer?.id || undefined
            );
          }
          sublayerIds.push(rasterId);
          this.ensureVillageOnTop();

          const shouldFitRaster =
            (asset.cogUrl || (!this.filterActive && !this.activeLayers.has("gp_boundaries"))) &&
            Array.isArray(asset.coordinates) &&
            asset.coordinates.length === 4;
          if (shouldFitRaster) {
            const lngs = asset.coordinates.map((c) => c[0]);
            const lats = asset.coordinates.map((c) => c[1]);
            this.map.fitBounds(
              [
                [Math.min(...lngs), Math.min(...lats)],
                [Math.max(...lngs), Math.max(...lats)],
              ],
              { padding: 40, maxZoom: asset.fitMaxZoom ?? 11, duration: 700 }
            );
          }
        };

        this.activeLayers.set(asset.id, {
          asset,
          opacity,
          visible: true,
          sublayerIds,
          filter: null,
          skipFit: false,
        });
        this.selectedLayerId = asset.id;

        this._whenMapReady(addRasterToMap);

        this.refreshInspectorAndLegend();
        return;
      }

      const geojson = await this.loadGeoJson(asset);

      const addToMap = () => {
        if (!this.map.getSource(sourceId)) {
          this.map.addSource(sourceId, {
            type: "geojson",
            data: geojson,
          });
        }

        const colorExpr = buildColorExpression(asset.style);

        if (asset.geometryType === "polygon") {
          const fillId = `local-layer-${asset.id}-fill`;
          const outlineId = `local-layer-${asset.id}-outline`;
          const isNoFill = Boolean(asset.style?.noFill);
          if (!this.map.getLayer(fillId)) {
            this.map.addLayer({
              id: fillId,
              type: "fill",
              source: sourceId,
              paint: {
                "fill-color": isNoFill ? "rgba(0,0,0,0)" : colorExpr,
                "fill-opacity": isNoFill ? 0 : opacity,
              },
            });
          }
          sublayerIds.push(fillId);

          if (!this.map.getLayer(outlineId)) {
            this.map.addLayer({
              id: outlineId,
              type: "line",
              source: sourceId,
              paint: {
                "line-color": isNoFill ? colorExpr : asset.style?.outlineColor || "#ffffff",
                "line-width": asset.style?.outlineWidth || 1.2,
                "line-opacity": isNoFill ? opacity : Math.min(1, opacity + 0.35),
              },
            });
          }
          sublayerIds.push(outlineId);
        } else if (asset.geometryType === "line") {
          const lineId = `local-layer-${asset.id}-line`;
          if (!this.map.getLayer(lineId)) {
            this.map.addLayer({
              id: lineId,
              type: "line",
              source: sourceId,
              layout: {
                "line-join": "round",
                "line-cap": "round",
              },
              paint: {
                "line-color": colorExpr,
                "line-width": buildLineWidthExpression(asset.style),
                "line-opacity": opacity,
              },
            });
          }
          sublayerIds.push(lineId);
        } else if (asset.geometryType === "point") {
          const circleId = `local-layer-${asset.id}-circle`;
          if (!this.map.getLayer(circleId)) {
            this.map.addLayer({
              id: circleId,
              type: "circle",
              source: sourceId,
              paint: {
                "circle-radius": asset.style?.radius || 6,
                "circle-color": colorExpr,
                "circle-stroke-color": asset.style?.strokeColor || "#ffffff",
                "circle-stroke-width": asset.style?.strokeWidth || 1.5,
                "circle-opacity": opacity,
              },
            });
          }
          sublayerIds.push(circleId);
        }

        if (asset.labelField) {
          const labelId = `local-layer-${asset.id}-label`;
          if (!this.map.getLayer(labelId)) {
            this.map.addLayer({
              id: labelId,
              type: "symbol",
              source: sourceId,
              minzoom: asset.geometryType === "point" ? 9 : 10,
              layout: {
                "text-field": ["get", asset.labelField],
                "text-size": 11,
                "text-anchor": asset.geometryType === "point" ? "top" : "center",
                "text-offset": asset.geometryType === "point" ? [0, 0.8] : [0, 0],
                "text-allow-overlap": false,
              },
              paint: {
                "text-color": "#0f172a",
                "text-halo-color": "#ffffff",
                "text-halo-width": 1.5,
              },
            });
          }
          sublayerIds.push(labelId);
        }

        // Apply pending filter if one was set before layer finished loading
        const entry = this.activeLayers.get(asset.id);
        if (entry?.filter) {
          for (const id of sublayerIds) {
            if (this.map.getLayer(id)) {
              this.map.setFilter(id, entry.filter);
            }
          }
        }

        this.ensureVillageOnTop();

        const shouldFit =
          !this.filterActive &&
          !entry?.skipFit &&
          (asset.id === "gp_boundaries" || !this.activeLayers.has("gp_boundaries"));
        if (shouldFit) {
          this.fitToFeatures(geojson.features, { maxZoom: 12 });
        }
      };

      const entry = {
        asset,
        opacity,
        visible: true,
        sublayerIds,
        filter: null,
        skipFit: false,
      };
      this.activeLayers.set(asset.id, entry);
      this.selectedLayerId = asset.id;

      this._whenMapReady(addToMap);

      this.refreshInspectorAndLegend();
    } catch (err) {
      showToast(`Could not load '${asset.name}': ${err.message}`, "error", 5000);
    }
  }

  removeLayer(layerId) {
    const entry = this.activeLayers.get(layerId);
    if (entry) {
      for (const id of entry.sublayerIds) {
        if (this.map.getLayer(id)) {
          this.map.removeLayer(id);
        }
      }
    }
    const sourceId = `local-source-${layerId}`;
    if (this.map.getSource(sourceId)) {
      this.map.removeSource(sourceId);
    }
    this.activeLayers.delete(layerId);
    if (this.selectedLayerId === layerId) {
      const keys = Array.from(this.activeLayers.keys());
      this.selectedLayerId = keys.length ? keys[keys.length - 1] : null;
    }
    this.refreshInspectorAndLegend();
  }

  applyFilter(layerId, filterExpr) {
    const entry = this.activeLayers.get(layerId);
    if (!entry) return;
    entry.filter = filterExpr;
    for (const id of entry.sublayerIds) {
      if (this.map.getLayer(id)) {
        this.map.setFilter(id, filterExpr || null);
      }
    }
  }

  setOpacity(layerId, opacity) {
    const entry = this.activeLayers.get(layerId);
    if (!entry) return;
    entry.opacity = opacity;

    const fillId = `local-layer-${layerId}-fill`;
    const outlineId = `local-layer-${layerId}-outline`;
    const lineId = `local-layer-${layerId}-line`;
    const circleId = `local-layer-${layerId}-circle`;
    const rasterId = `local-layer-${layerId}-raster`;

    if (this.map.getLayer(rasterId)) {
      this.map.setPaintProperty(rasterId, "raster-opacity", opacity);
    }

    if (this.map.getLayer(fillId) && !entry.asset?.style?.noFill) {
      this.map.setPaintProperty(fillId, "fill-opacity", opacity);
    }
    if (this.map.getLayer(outlineId)) {
      this.map.setPaintProperty(
        outlineId,
        "line-opacity",
        entry.asset?.style?.noFill ? opacity : Math.min(1, opacity + 0.35)
      );
    }
    if (this.map.getLayer(lineId)) {
      this.map.setPaintProperty(lineId, "line-opacity", opacity);
    }
    if (this.map.getLayer(circleId)) {
      this.map.setPaintProperty(circleId, "circle-opacity", opacity);
    }
  }

  selectLayer(asset) {
    this.selectedLayerId = asset.id;
    this.renderInspector(asset);
  }

  getActiveAssets() {
    return Array.from(this.activeLayers.values()).map((entry) => entry.asset);
  }

  async _getRasterPixelData(asset) {
    if (this.rasterPixelCache.has(asset.id)) {
      return this.rasterPixelCache.get(asset.id);
    }
    if (!asset?.url || !Array.isArray(asset.coordinates) || asset.coordinates.length !== 4) {
      return null;
    }

    const lngs = asset.coordinates.map((c) => c[0]);
    const lats = asset.coordinates.map((c) => c[1]);
    const bounds = {
      minLon: Math.min(...lngs),
      maxLon: Math.max(...lngs),
      minLat: Math.min(...lats),
      maxLat: Math.max(...lats),
    };

    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = asset.url;
    });

    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth || img.width;
    canvas.height = img.naturalHeight || img.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    const cached = {
      width: canvas.width,
      height: canvas.height,
      data: imageData.data,
      bounds,
    };
    this.rasterPixelCache.set(asset.id, cached);
    return cached;
  }

  async _getRawGridData(asset) {
    if (!asset?.rawGridUrl) return null;
    if (this.rawGridCache.has(asset.id)) {
      return this.rawGridCache.get(asset.id);
    }
    try {
      const res = await fetch(asset.rawGridUrl);
      if (!res.ok) return null;
      const grid = await res.json();
      this.rawGridCache.set(asset.id, grid);
      return grid;
    } catch {
      return null;
    }
  }

  async queryActiveRastersAt(lng, lat) {
    const results = [];
    for (const entry of this.activeLayers.values()) {
      const asset = entry.asset;
      if (asset.type !== "raster" || !asset.url || !Array.isArray(asset.coordinates)) continue;
      try {
        const [raster, rawGrid] = await Promise.all([
          this._getRasterPixelData(asset),
          this._getRawGridData(asset),
        ]);
        if (!raster) continue;
        const { minLon, maxLon, minLat, maxLat } = raster.bounds;
        if (lng < minLon || lng > maxLon || lat < minLat || lat > maxLat) continue;

        const px = Math.min(
          raster.width - 1,
          Math.max(0, Math.floor(((lng - minLon) / (maxLon - minLon)) * raster.width))
        );
        const py = Math.min(
          raster.height - 1,
          Math.max(0, Math.floor(((maxLat - lat) / (maxLat - minLat)) * raster.height))
        );
        const idx = (py * raster.width + px) * 4;
        const r = raster.data[idx];
        const g = raster.data[idx + 1];
        const b = raster.data[idx + 2];
        const a = raster.data[idx + 3];

        if (a === 0) continue;

        let rawValue = null;
        if (rawGrid && Array.isArray(rawGrid.bounds) && rawGrid.bounds.length === 4) {
          const [gMinLon, gMinLat, gMaxLon, gMaxLat] = rawGrid.bounds;
          if (lng >= gMinLon && lng <= gMaxLon && lat >= gMinLat && lat <= gMaxLat) {
            const gx = Math.min(
              rawGrid.width - 1,
              Math.max(0, Math.floor(((lng - gMinLon) / (gMaxLon - gMinLon)) * rawGrid.width))
            );
            const gy = Math.min(
              rawGrid.height - 1,
              Math.max(0, Math.floor(((gMaxLat - lat) / (gMaxLat - gMinLat)) * rawGrid.height))
            );
            const val = rawGrid.values?.[gy * rawGrid.width + gx];
            if (val !== null && val !== undefined) {
              rawValue = val;
            }
          }
        }

        const rgbHex =
          "#" +
          [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");

        let matchedLabel = `RGB(${r}, ${g}, ${b})`;
        let matchedColor = rgbHex;
        const legendItems = asset.legend?.items || [];
        if (legendItems.length > 0) {
          let bestDist = Infinity;
          for (const item of legendItems) {
            if (!item.color || !item.color.startsWith("#")) continue;
            const ir = parseInt(item.color.slice(1, 3), 16);
            const ig = parseInt(item.color.slice(3, 5), 16);
            const ib = parseInt(item.color.slice(5, 7), 16);
            const dist = (r - ir) ** 2 + (g - ig) ** 2 + (b - ib) ** 2;
            if (dist < bestDist) {
              bestDist = dist;
              matchedLabel = item.label;
              matchedColor = item.color;
            }
          }
        }

        results.push({
          asset,
          label: matchedLabel,
          color: matchedColor,
          rgb: [r, g, b],
          rawValue,
          unit: rawGrid?.unit || asset.unit || "",
        });
      } catch {
        // Ignore raster read error for individual layer
      }
    }
    return results;
  }

  getInteractiveLayerIds() {
    const overlayIds = [];
    const boundaryIds = [];
    for (const entry of this.activeLayers.values()) {
      for (const id of entry.sublayerIds) {
        if (!id.endsWith("-label") && !id.endsWith("-outline") && !id.endsWith("-raster")) {
          if (entry.asset.id === "gp_boundaries") {
            boundaryIds.push(id);
          } else {
            overlayIds.push(id);
          }
        }
      }
    }
    // Query active overlay/point layers first so clicking inside a GP shows active layer data
    return [...overlayIds, ...boundaryIds];
  }

  refreshInspectorAndLegend() {
    const activeAssets = this.getActiveAssets();
    renderLegends(activeAssets);

    if (this.selectedLayerId && this.activeLayers.has(this.selectedLayerId)) {
      this.renderInspector(this.activeLayers.get(this.selectedLayerId).asset);
    } else if (activeAssets.length === 0) {
      const infoEl = document.getElementById("active-layer-info");
      if (infoEl) {
        infoEl.innerHTML = `<p class="muted-text">Select a layer from the catalogue to view details and adjust opacity.</p>`;
      }
    }
  }

  renderInspector(asset) {
    const infoEl = document.getElementById("active-layer-info");
    if (!infoEl) return;

    const activeEntry = this.activeLayers.get(asset.id);
    const currentOpacity = activeEntry ? activeEntry.opacity : asset.opacity ?? 0.6;
    const metaText =
      asset.type === "raster"
        ? `Type: <strong>${asset.cogUrl ? "COG" : "raster"}</strong> | Style: <strong>${
            asset.cogUrl ? "RGB" : "QML / VAT"
          }</strong> | CRS: ${asset.crs}`
        : `Geometry: <strong>${asset.geometryType}</strong> | Features: <strong>${
            this.dataCache.get(asset.id)?.features?.length != null
              ? `${this.dataCache.get(asset.id).features.length} features`
              : "Not loaded"
          }</strong> | CRS: ${asset.crs}`;

    infoEl.innerHTML = `
      <strong>${asset.name}</strong>
      <p class="muted-text" style="margin-top:4px;">${asset.description || "No description."}</p>
      <p class="muted-text" style="margin-top:6px;">
        ${metaText}
      </p>
      <div class="opacity-control">
        <label for="inspector-opacity-slider">
          <span>Opacity</span>
          <span id="inspector-opacity-value">${Math.round(currentOpacity * 100)}%</span>
        </label>
        <input
          id="inspector-opacity-slider"
          type="range"
          min="0"
          max="1"
          step="0.05"
          value="${currentOpacity}"
          ${activeEntry ? "" : "disabled"}
        />
      </div>
    `;

    const slider = document.getElementById("inspector-opacity-slider");
    const valEl = document.getElementById("inspector-opacity-value");
    slider?.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      if (valEl) valEl.textContent = `${Math.round(val * 100)}%`;
      this.setOpacity(asset.id, val);
    });
  }
}
