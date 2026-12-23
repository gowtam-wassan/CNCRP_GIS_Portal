/**
 * Cascading State, District, Block, GP, and Village filter powered by CNCRP_block1.csv
 * with zooming to GP_Boundary.geojson polygons and Village points.
 */

const CSV_URL = "assets/data/CNCRP_block1.csv";
const GP_BOUNDARY_URL = "assets/vectors/GP_Boundary.geojson";
const GP_LAYER_ID = "gp_boundaries";
const VILLAGE_LAYER_ID = "village_points";

function parseCsvToFeatures(csvText) {
  const lines = csvText.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((s) => s.trim());
  const features = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",");
    if (cols.length < headers.length) continue;
    const props = {};
    headers.forEach((h, idx) => {
      props[h] = (cols[idx] || "").trim();
    });
    const lat = parseFloat(props.Latitude);
    const lon = parseFloat(props.Longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    props.HH = Number(props.HH) || 0;
    features.push({
      type: "Feature",
      properties: props,
      geometry: {
        type: "Point",
        coordinates: [lon, lat],
      },
    });
  }
  return features;
}

export class LocationFilter {
  constructor({ layerManager }) {
    this.layerManager = layerManager;
    this.features = [];
    this.gpFeatures = [];

    this.stateEl = document.getElementById("filter-state");
    this.districtEl = document.getElementById("filter-district");
    this.blockEl = document.getElementById("filter-block");
    this.gpEl = document.getElementById("filter-gp");
    this.villageEl = document.getElementById("filter-village");
    this.resetEl = document.getElementById("btn-reset-filters");
    this.summaryEl = document.getElementById("filter-summary");
    this.panelEl = document.getElementById("location-filter-panel");
    this.bodyEl = document.getElementById("location-filter-body");
    this.toggleEl = document.getElementById("btn-toggle-filter");

    this._bindEvents();
  }

  _bindEvents() {
    this.stateEl?.addEventListener("change", () => {
      this._populateDistricts();
      this._populateBlocks();
      this._populateGps();
      this._populateVillages();
      this._apply();
    });

    this.districtEl?.addEventListener("change", () => {
      this._populateBlocks();
      this._populateGps();
      this._populateVillages();
      this._apply();
    });

    this.blockEl?.addEventListener("change", () => {
      this._populateGps();
      this._populateVillages();
      this._apply();
    });

    this.gpEl?.addEventListener("change", () => {
      this._populateVillages();
      this._apply();
    });

    this.villageEl?.addEventListener("change", () => {
      this._apply();
    });

    this.resetEl?.addEventListener("click", () => {
      this.reset();
    });

    this.toggleEl?.addEventListener("click", () => {
      const isCollapsed = this.panelEl?.classList.toggle("location-filter-panel--collapsed");
      this.bodyEl?.classList.toggle("hidden", isCollapsed);
      this.toggleEl?.setAttribute("aria-expanded", String(!isCollapsed));
    });
  }

  setGpBoundaries(geojson) {
    this.gpFeatures = (geojson?.features || []).filter((f) => f && f.properties);
  }

  async init() {
    try {
      const [csvRes, gpData] = await Promise.all([
        fetch(CSV_URL),
        this.gpFeatures.length
          ? Promise.resolve({ features: this.gpFeatures })
          : fetch(GP_BOUNDARY_URL).then((r) => (r.ok ? r.json() : { features: [] })),
      ]);

      if (!csvRes.ok) throw new Error(`HTTP ${csvRes.status}`);
      const csvText = await csvRes.text();
      this.features = parseCsvToFeatures(csvText);
      this.setGpBoundaries(gpData);

      this._populateStates();
      this._populateDistricts();
      this._populateBlocks();
      this._populateGps();
      this._populateVillages();
      this._updateSummary(this.features.length);
    } catch (err) {
      if (this.summaryEl) {
        this.summaryEl.textContent = `Could not load location filter: ${err.message}`;
      }
    }
  }

  _getUniqueSorted(features, prop) {
    const set = new Set();
    for (const f of features) {
      const val = f.properties?.[prop];
      if (val !== null && val !== undefined && String(val).trim() !== "") {
        set.add(String(val).trim());
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }

  _setSelectOptions(selectEl, values, placeholder) {
    if (!selectEl) return;
    const prev = selectEl.value;
    selectEl.innerHTML = `<option value="">${placeholder}</option>`;
    for (const v of values) {
      const opt = document.createElement("option");
      opt.value = v;
      opt.textContent = v;
      selectEl.appendChild(opt);
    }
    if (prev && values.includes(prev)) {
      selectEl.value = prev;
    } else {
      selectEl.value = "";
    }
  }

  _getFilteredFeatures({
    includeDistrict = true,
    includeBlock = true,
    includeGp = true,
    includeVillage = true,
  } = {}) {
    const state = this.stateEl?.value || "";
    const district = includeDistrict ? this.districtEl?.value || "" : "";
    const block = includeBlock ? this.blockEl?.value || "" : "";
    const gp = includeGp ? this.gpEl?.value || "" : "";
    const village = includeVillage ? this.villageEl?.value || "" : "";

    return this.features.filter((f) => {
      const p = f.properties;
      if (state && (p.state || "") !== state) return false;
      if (district && (p.district || "") !== district) return false;
      if (block && (p.block || "") !== block) return false;
      if (gp && (p.GP || "") !== gp) return false;
      if (village && (p.Village || "") !== village) return false;
      return true;
    });
  }

  _populateStates() {
    const states = this._getUniqueSorted(this.features, "state");
    this._setSelectOptions(this.stateEl, states, "All States");
  }

  _populateDistricts() {
    const subset = this._getFilteredFeatures({
      includeDistrict: false,
      includeBlock: false,
      includeGp: false,
      includeVillage: false,
    });
    const districts = this._getUniqueSorted(subset, "district");
    this._setSelectOptions(this.districtEl, districts, "All Districts");
  }

  _populateBlocks() {
    const subset = this._getFilteredFeatures({
      includeDistrict: true,
      includeBlock: false,
      includeGp: false,
      includeVillage: false,
    });
    const blocks = this._getUniqueSorted(subset, "block");
    this._setSelectOptions(this.blockEl, blocks, "All Blocks");
  }

  _populateGps() {
    const subset = this._getFilteredFeatures({
      includeDistrict: true,
      includeBlock: true,
      includeGp: false,
      includeVillage: false,
    });
    const gps = this._getUniqueSorted(subset, "GP");
    this._setSelectOptions(this.gpEl, gps, "All GPs");
  }

  _populateVillages() {
    const subset = this._getFilteredFeatures({
      includeDistrict: true,
      includeBlock: true,
      includeGp: true,
      includeVillage: false,
    });
    const villages = this._getUniqueSorted(subset, "Village");
    this._setSelectOptions(this.villageEl, villages, "All Villages");
  }

  _apply() {
    const state = this.stateEl?.value || "";
    const district = this.districtEl?.value || "";
    const block = this.blockEl?.value || "";
    const gp = this.gpEl?.value || "";
    const village = this.villageEl?.value || "";

    const conditions = [];
    if (state) conditions.push(["==", ["get", "state"], state]);
    if (district) conditions.push(["==", ["get", "district"], district]);
    if (block) conditions.push(["==", ["get", "block"], block]);
    if (gp) conditions.push(["==", ["get", "GP"], gp]);
    if (village) conditions.push(["==", ["get", "Village"], village]);

    const villageFilterExpr = conditions.length > 0 ? ["all", ...conditions] : null;
    this.layerManager?.setFilterActive(conditions.length > 0);
    this.layerManager?.applyFilter(VILLAGE_LAYER_ID, villageFilterExpr);

    const matchingVillages = this._getFilteredFeatures();
    this._updateSummary(matchingVillages.length);

    if (gp && window.portalAcasa) {
      window.portalAcasa.setGp(gp);
    }

    // Filter GP Boundaries to the selected GP (or GPs in the filtered subset)
    const matchingGpNames = Array.from(
      new Set(matchingVillages.map((f) => f.properties?.GP).filter(Boolean))
    );
    const gpFilterExpr =
      conditions.length > 0 && matchingGpNames.length > 0
        ? ["in", ["get", "Name"], ["literal", matchingGpNames]]
        : null;
    this.layerManager?.applyFilter(GP_LAYER_ID, gpFilterExpr);

    const mgnregaFilterExpr =
      conditions.length > 0 && matchingGpNames.length > 0
        ? ["in", ["get", "gp_name"], ["literal", matchingGpNames]]
        : null;
    this.layerManager?.applyFilter("mgnrega", mgnregaFilterExpr);

    // Zoom logic:
    // 1. If a specific Village is selected -> zoom to that Village point
    // 2. If only State is selected -> zoom to State extent (e.g., Andhra Pradesh)
    // 3. Otherwise if GP boundaries match -> zoom to the GP boundary polygon(s)
    // 4. Fallback -> zoom to matching village points
    if (village && matchingVillages.length > 0) {
      this.layerManager?.fitToFeatures(matchingVillages, { maxZoom: 15 });
      return;
    }

    if (state && !district && !block && !gp && !village) {
      if (state.toLowerCase() === "andhra pradesh" && this.layerManager?.map) {
        this.layerManager.map.fitBounds(
          [
            [76.75, 12.6],
            [84.77, 19.16],
          ],
          { padding: 30, maxZoom: 7, duration: 700 }
        );
        return;
      }
    }

    const matchingGpPolygons = this.gpFeatures.filter((f) =>
      matchingGpNames.includes(f.properties?.Name)
    );
    if (matchingGpPolygons.length > 0) {
      this.layerManager?.fitToFeatures(matchingGpPolygons, {
        maxZoom: gp ? 13 : block ? 12 : 11,
      });
    } else if (matchingVillages.length > 0) {
      this.layerManager?.fitToFeatures(matchingVillages, {
        maxZoom: gp ? 13 : block ? 12 : 11,
      });
    }
  }

  _updateSummary(count) {
    if (!this.summaryEl) return;
    const total = this.features.length;
    this.summaryEl.textContent = `Showing ${count} of ${total} villages`;
  }

  reset() {
    if (this.stateEl) this.stateEl.value = "";
    if (this.districtEl) this.districtEl.value = "";
    if (this.blockEl) this.blockEl.value = "";
    if (this.gpEl) this.gpEl.value = "";
    if (this.villageEl) this.villageEl.value = "";
    this._populateDistricts();
    this._populateBlocks();
    this._populateGps();
    this._populateVillages();
    this._apply();
  }
}
