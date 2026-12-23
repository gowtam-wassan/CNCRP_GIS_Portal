/**
 * Main application bootstrap for the Geospatial Web GIS Portal.
 */

import { checkHealth } from "./api.js?v=12";
import { AcasaPanel } from "./acasa-panel.js";
import { AreaSelectionManager } from "./area-selection.js?v=12";
import { initBasemapSwitcher } from "./basemaps.js";
import { DrawingManager } from "./drawing.js?v=12";
import { initExportPanel } from "./export.js?v=12";
import { LayerCatalog } from "./layer-catalog.js?v=12";
import { LayerManager } from "./layer-manager.js?v=12";
import { LocationFilter } from "./location-filter.js";
import { initMap } from "./map.js";
import { showToast } from "./notifications.js";
import { initCoordinateJump } from "./search.js";
import { TaskManager } from "./task-manager.js";

function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

function initUiToggles() {
  const leftSidebar = document.getElementById("left-sidebar");
  const rightPanel = document.getElementById("right-panel");
  const taskDrawer = document.getElementById("task-drawer");

  document.getElementById("btn-toggle-sidebar")?.addEventListener("click", () => {
    leftSidebar?.classList.toggle("sidebar--collapsed");
  });

  document.getElementById("btn-toggle-right-panel")?.addEventListener("click", () => {
    rightPanel?.classList.toggle("sidebar--collapsed");
  });

  document.getElementById("btn-toggle-tasks")?.addEventListener("click", () => {
    taskDrawer?.classList.toggle("hidden");
  });

  document.getElementById("btn-close-tasks")?.addEventListener("click", () => {
    taskDrawer?.classList.add("hidden");
  });

  document.getElementById("btn-help")?.addEventListener("click", () => {
    showToast("Use the left catalogue to toggle layers and the right panel to inspect or export.", "info", 5000);
  });

  // Right panel tabs
  const tabs = document.querySelectorAll(".panel-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        t.classList.remove("panel-tab--active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("panel-tab--active");
      tab.setAttribute("aria-selected", "true");

      document.querySelectorAll(".tab-content").forEach((panel) => {
        panel.classList.remove("tab-content--active");
      });
      document.getElementById(`tab-${target}`)?.classList.add("tab-content--active");
    });
  });
}

async function updateConnectionStatus() {
  const pill = document.getElementById("connection-status");
  const textEl = document.getElementById("connection-status-text");
  if (!pill || !textEl) return;

  try {
    await checkHealth();
    pill.classList.remove("status-pill--checking", "status-pill--error", "status-pill--warning");
    pill.classList.add("status-pill--connected");
    textEl.textContent = "Local GeoJSON Ready";
  } catch (err) {
    pill.classList.remove("status-pill--checking", "status-pill--connected", "status-pill--warning");
    pill.classList.add("status-pill--error");
    textEl.textContent = "Data Error";
    showToast(`Data initialization failed: ${err.message}`, "error");
  }
}

function formatFeaturePopup(layerId, props) {
  const rows = [];
  const add = (label, key) => {
    const val = props?.[key];
    if (val !== null && val !== undefined && String(val).trim() !== "") {
      rows.push(`<tr><td style="padding:2px 8px 2px 0;color:#5c6575;">${label}</td><td style="padding:2px 0;font-weight:600;">${val}</td></tr>`);
    }
  };

  if (layerId.includes("gp_boundaries")) {
    add("GP Name", "Name");
    add("District", "District");
    if (props?.area !== null && props?.area !== undefined && !isNaN(Number(props.area))) {
      const acres = (Number(props.area) * 247.105381).toFixed(2);
      rows.push(`<tr><td style="padding:2px 8px 2px 0;color:#5c6575;">Area (acres)</td><td style="padding:2px 0;font-weight:600;">${acres}</td></tr>`);
    }
  } else if (layerId.includes("village_points")) {
    add("Village", "Village");
    add("GP", "GP");
    add("Block", "block");
    add("District", "district");
    add("State", "state");
    add("Households", "HH");
  } else if (layerId.includes("gwr")) {
    add("Class", "CLASS");
    add("Block", "BLOCK");
    add("District", "DISTRICT");
    add("Stage (%)", "Stage_of_G");
  } else if (layerId.includes("major_aquifers")) {
    add("Aquifer", "aquifer");
    add("System", "system");
    add("MBGL", "mbgl");
  } else if (layerId.includes("lithology")) {
    add("Lithology", "lithologic");
    add("Group", "group_name");
    add("Age", "age");
  } else if (layerId.includes("geology")) {
    add("Index / Unit", "index_");
    add("Supergroup", "supergroup");
    add("Group", "group_");
    add("Stratigraphy", "stratigrap_new");
    add("Age", "age");
  } else if (layerId.includes("geomorphology")) {
    add("Landform", "descriptio");
    add("Code", "GEOMORPHOL");
  } else if (layerId.includes("lineament")) {
    add("Sym ID", "symid");
    add("Type", "l2descript");
    add("Category", "l1descript");
  } else if (layerId.includes("drainage_network")) {
    add("Stream Order", "ORDER");
    add("Type", "stream_typ");
    add("Network ID", "network");
  } else if (layerId.includes("watershed")) {
    add("Watershed Code", "wsconc");
    add("Sub-basin", "sbcode");
    add("Area (sq. km)", "area_sqkm");
  } else if (layerId.includes("mgnrega")) {
    add("Work Name", "work_name");
    add("Category", "work_cat_name");
    add("Status", "pro_status");
    add("Financial Year", "fin_year");
    add("Work Code", "work_code");
    add("GP", "gp_name");
    add("District", "district");
  }

  if (rows.length === 0) {
    Object.entries(props || {})
      .slice(0, 6)
      .forEach(([k, v]) => {
        if (v !== null && v !== undefined && String(v).trim() !== "") {
          rows.push(`<tr><td style="padding:2px 8px 2px 0;color:#5c6575;">${k}</td><td style="padding:2px 0;font-weight:600;">${v}</td></tr>`);
        }
      });
  }

  return `<table style="border-collapse:collapse;font-size:12px;margin-top:4px;">${rows.join("")}</table>`;
}

document.addEventListener("DOMContentLoaded", () => {
  initIcons();
  initUiToggles();

  let map = null;
  try {
    map = initMap("map");
    window.portalMap = map;
  } catch (err) {
    showToast(err.message, "error", 6000);
    const mapEl = document.getElementById("map");
    if (mapEl) {
      mapEl.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;padding:24px;text-align:center;color:#18244c;"><div><h3>Map library failed to load</h3><p>${err.message} Check your internet connection or CDN access (cdn.jsdelivr.net).</p></div></div>`;
    }
  }

  updateConnectionStatus();

  const areaSelection = new AreaSelectionManager();
  const taskManager = new TaskManager();
  let locationFilter = null;
  const layerManager = map
    ? new LayerManager(map, {
        onLayerDataLoaded: (layerId, geojson) => {
          if (layerId === "gp_boundaries" && locationFilter) {
            locationFilter.setGpBoundaries(geojson);
          }
        },
      })
    : null;

  locationFilter = new LocationFilter({ layerManager });
  locationFilter.init();
  const acasaPanel = new AcasaPanel({ layerManager });
  acasaPanel.init();
  window.portalAcasa = acasaPanel;
  window.portalFilter = locationFilter;
  window.portalArea = areaSelection;
  window.portalTasks = taskManager;
  window.portalLayers = layerManager;

  const catalog = new LayerCatalog({
    onLayerToggle: (layer, visible) => {
      if (layerManager) {
        layerManager.toggleLayer(layer, visible);
      }
    },
    onLayerSelect: (layer) => {
      if (layerManager) {
        layerManager.selectLayer(layer);
      }
    },
  });
  window.portalCatalog = catalog;

  if (map) {
    initBasemapSwitcher(map);
    initCoordinateJump(map);

    const drawing = new DrawingManager(map, areaSelection);
    window.portalDrawing = drawing;

    initExportPanel({ map, layerManager, areaSelection, taskManager });

    // Feature & raster pixel info popup when clicking map outside drawing mode
    map.on("click", async (e) => {
      if (drawing.isDrawing()) return;
      const interactiveIds = layerManager.getInteractiveLayerIds();
      const features =
        interactiveIds.length > 0
          ? map.queryRenderedFeatures(e.point, { layers: interactiveIds })
          : [];
      const rasterHits = await layerManager.queryActiveRastersAt(e.lngLat.lng, e.lngLat.lat);

      if ((!features || features.length === 0) && rasterHits.length === 0) return;

      // Group first hit per active layer, prioritizing non-boundary overlay layers first
      const seenLayers = new Set();
      const orderedHits = [];
      for (const feat of features || []) {
        const lid = feat.layer.id;
        if (seenLayers.has(lid)) continue;
        seenLayers.add(lid);
        orderedHits.push(feat);
      }
      orderedHits.sort((a, b) => {
        const aIsBoundary = a.layer.id.includes("gp_boundaries") ? 1 : 0;
        const bIsBoundary = b.layer.id.includes("gp_boundaries") ? 1 : 0;
        return aIsBoundary - bIsBoundary;
      });

      const sections = [];

      for (const rh of rasterHits) {
        const valText =
          rh.rawValue !== null && rh.rawValue !== undefined
            ? `<div style="font-size:12px;color:#18244c;margin-top:3px;">Pixel Value: <strong>${rh.rawValue}</strong>${rh.unit ? ` <span style="color:#5c6575;">(${rh.unit})</span>` : ""}</div>`
            : "";
        sections.push(`<div style="margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #e5e7eb;">
          <strong>${rh.asset.name}</strong>
          <div style="font-size:11px;color:#5c6575;">Raster Pixel</div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:4px;font-size:12px;font-weight:600;">
            <span style="display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid rgba(0,0,0,0.2);background:${rh.color};flex-shrink:0;"></span>
            <span>${rh.label}</span>
          </div>
          ${valText}
        </div>`);
      }

      orderedHits.slice(0, 4).forEach((feat) => {
        const baseId = feat.layer.id.replace(/^local-layer-/, "").replace(/-(fill|line|circle)$/, "");
        const asset = layerManager.activeLayers.get(baseId)?.asset;
        const title =
          feat.properties?.Village ||
          feat.properties?.Name ||
          asset?.name ||
          baseId;
        const subtitle =
          asset?.name && title !== asset.name
            ? `<div style="font-size:11px;color:#5c6575;">${asset.name}</div>`
            : "";
        const extraAcasa =
          feat.layer.id.includes("gp_boundaries") && feat.properties?.Name
            ? acasaPanel.getGpPopupSummary(feat.properties.Name)
            : "";
        if (feat.layer.id.includes("gp_boundaries") && feat.properties?.Name) {
          acasaPanel.setGp(feat.properties.Name);
        }
        sections.push(`<div style="margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #e5e7eb;">
          <strong>${title}</strong>${subtitle}
          ${formatFeaturePopup(feat.layer.id, feat.properties)}
          ${extraAcasa}
        </div>`);
      });

      new maplibregl.Popup({ maxWidth: "320px" })
        .setLngLat(e.lngLat)
        .setHTML(`<div style="max-height:260px;overflow-y:auto;">${sections.join("")}</div>`)
        .addTo(map);
    });

    map.on("mousemove", (e) => {
      if (drawing.isDrawing()) {
        map.getCanvas().style.cursor = "crosshair";
        return;
      }
      const interactiveIds = layerManager.getInteractiveLayerIds();
      if (interactiveIds.length === 0) {
        map.getCanvas().style.cursor = "";
        return;
      }
      const features = map.queryRenderedFeatures(e.point, { layers: interactiveIds });
      map.getCanvas().style.cursor = features.length > 0 ? "pointer" : "";
    });

    catalog.load().catch((err) => {
      showToast(`Failed to load layer catalog: ${err.message}`, "error", 6000);
    });
  } else {
    catalog.load().catch(() => {});
  }

  taskManager.refresh();
});
