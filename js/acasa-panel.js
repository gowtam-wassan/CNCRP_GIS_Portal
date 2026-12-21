/**
 * ICAR-ACASA Climate, Risk & Adaptation panel integrated with GP Boundaries.
 */

const ACASA_DATA_URL = "assets/data/acasa_gp_data.json";

const CAT_COLORS = {
  "Very Low": "#22c55e",
  Low: "#84cc16",
  Medium: "#eab308",
  High: "#f97316",
  "Very High": "#ef4444",
  Nil: "#cbd5e1",
};

function getPixelBadge(val) {
  if (val === null || val === undefined) {
    return `<span class="acasa-badge">District-level</span>`;
  }
  const rounded = Math.round(val);
  const labels = {
    0: ["Nil / No Risk", "acasa-badge--low"],
    1: ["Very Low", "acasa-badge--low"],
    2: ["Low", "acasa-badge--low"],
    3: ["Medium", "acasa-badge--med"],
    4: ["High", "acasa-badge--high"],
    5: ["Very High", "acasa-badge--high"],
  };
  const [text, cls] = labels[rounded] || [`Class ${val}`, ""];
  return `<span class="acasa-badge ${cls}">GP Pixel: ${text}</span>`;
}

function renderDistBar(summary) {
  if (!summary?.croppedArea) return "";
  const entries = Object.entries(summary.croppedArea).filter(([, v]) => Number(v) > 0);
  const total = entries.reduce((s, [, v]) => s + Number(v), 0);
  if (total <= 0) return "";

  const segments = entries
    .map(([cat, val]) => {
      const pct = ((Number(val) / total) * 100).toFixed(1);
      return `<div style="width:${pct}%;background:${CAT_COLORS[cat] || "#94a3b8"}" title="${cat}: ${Number(val).toFixed(1)} ha (${pct}%)"></div>`;
    })
    .join("");

  const meta = entries
    .map(([cat, val]) => {
      const pct = ((Number(val) / total) * 100).toFixed(0);
      return `<span><span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${CAT_COLORS[cat] || "#94a3b8"};margin-right:3px;"></span>${cat}: ${pct}%</span>`;
    })
    .join("");

  const popTotal = Object.values(summary.ruralPop || {}).reduce((s, v) => s + Number(v || 0), 0);
  const popText = popTotal > 0 ? ` • Rural Pop: ${popTotal.toLocaleString()}` : "";

  return `
    <div class="acasa-dist-bar">${segments}</div>
    <div class="acasa-dist-meta">${meta}<span>(Area: ${total.toFixed(0)} ha${popText})</span></div>
  `;
}

export class AcasaPanel {
  constructor({ layerManager } = {}) {
    this.layerManager = layerManager || null;
    this.container = document.getElementById("acasa-panel-container");
    this.data = null;
    this.selectedGp = "Kanduru";
    this.selectedCropId = 14; // Groundnut default
    this.selectedScenario = "Baseline";
    this.activeOverlayKey = null; // vulnerability | exposure | hazard | rainfall
    this.activeOverlayLayerId = null;
  }

  async init() {
    if (!this.container) return;
    try {
      const res = await fetch(ACASA_DATA_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.data = await res.json();
      if (this.data?.gpProfiles?.length) {
        this.selectedGp = this.data.gpProfiles[0].gpName;
      }
      this.render();
    } catch (err) {
      this.container.innerHTML = `<p class="muted-text">Could not load ACASA data: ${err.message}</p>`;
    }
  }

  setGp(gpName) {
    if (!gpName || !this.data?.gpProfiles?.some((g) => g.gpName === gpName)) return;
    this.selectedGp = gpName;
    if (this.activeOverlayKey) {
      this._toggleOverlay(this.activeOverlayKey, true);
    }
    this.render();
  }

  _buildOverlayAsset(overlay) {
    const labels =
      overlay.label === "Seasonal Rainfall"
        ? ["Very Low", "Low", "Medium", "High", "Very High"]
        : ["Very Low", "Low", "Medium", "High", "Very High"];
    return {
      id: overlay.id,
      name: overlay.name,
      category: "ACASA Climate",
      type: "raster",
      geometryType: "raster",
      url: overlay.url,
      coordinates: overlay.coordinates,
      opacity: 0.75,
      crs: "EPSG:4326",
      description: `ICAR-ACASA ${overlay.label} raster map.`,
      legend: {
        items: (overlay.ramp || []).map((color, idx) => ({
          label: labels[idx] || `Class ${idx + 1}`,
          color,
        })),
      },
    };
  }

  _toggleOverlay(key, enabled) {
    if (!this.layerManager) return;
    if (this.activeOverlayLayerId) {
      this.layerManager.removeLayer(this.activeOverlayLayerId);
      this.activeOverlayLayerId = null;
    }
    if (!enabled) {
      this.activeOverlayKey = null;
      return;
    }
    const gpOverlays = this.data?.rasterOverlays?.[this.selectedGp];
    const overlay = gpOverlays?.[key];
    if (!overlay) return;
    this.activeOverlayKey = key;
    this.activeOverlayLayerId = overlay.id;
    this.layerManager.toggleLayer(this._buildOverlayAsset(overlay), true);
  }

  getGpPopupSummary(gpName) {
    const profile = this.data?.gpProfiles?.find((g) => g.gpName === gpName);
    if (!profile) return "";
    const crop = profile.crops.find((c) => c.commodity_id === this.selectedCropId) || profile.crops[0];
    const riskIdx = crop?.risks?.find((r) => r.risk === "Risk Index") || crop?.risks?.[0];
    const scenData = riskIdx?.scenarios?.[this.selectedScenario] || riskIdx?.scenarios?.Baseline;
    const pixelHtml = scenData ? getPixelBadge(scenData.gpPixelValue) : "";
    const adaptCount = crop?.allAdaptationsList?.length || 0;
    return `
      <div style="margin-top:6px;padding-top:6px;border-top:1px dashed #cbd5e1;font-size:11px;">
        <div style="font-weight:700;color:#18244c;margin-bottom:3px;">ICAR-ACASA (${crop?.commodity || "Crop"} • ${this.selectedScenario})</div>
        <div>${pixelHtml}</div>
        <div style="color:#5c6575;margin-top:3px;">${adaptCount} adaptation options available — open <strong>ACASA Climate</strong> tab for full profile.</div>
      </div>
    `;
  }

  render() {
    if (!this.container || !this.data) return;
    const gpProfiles = this.data.gpProfiles || [];
    const profile = gpProfiles.find((g) => g.gpName === this.selectedGp) || gpProfiles[0];
    if (!profile) return;

    const crops = profile.crops || [];
    const crop = crops.find((c) => c.commodity_id === Number(this.selectedCropId)) || crops[0];
    const trends = this.data.stateClimateTrends || {};

    const gpOptions = gpProfiles
      .map(
        (g) =>
          `<option value="${g.gpName}" ${g.gpName === profile.gpName ? "selected" : ""}>${g.gpName} (${g.district})</option>`
      )
      .join("");

    const cropOptions = crops
      .map(
        (c) =>
          `<option value="${c.commodity_id}" ${c.commodity_id === crop?.commodity_id ? "selected" : ""}>${c.commodity} (${c.group})</option>`
      )
      .join("");

    const scenarioOptions = ["Baseline", "SSP 2-4.5", "SSP 5-8.5"]
      .map(
        (s) =>
          `<option value="${s}" ${s === this.selectedScenario ? "selected" : ""}>${s}${s !== "Baseline" ? " (2050)" : " (1984-2013)"}</option>`
      )
      .join("");

    const risksHtml = (crop?.risks || [])
      .map((r) => {
        const sc = r.scenarios?.[this.selectedScenario] || r.scenarios?.Baseline;
        if (!sc) return "";
        return `
          <div class="acasa-risk-row">
            <div class="acasa-risk-header">
              <span>${r.risk} <span style="font-weight:400;color:#64748b;">(${r.ipcc})</span></span>
              ${getPixelBadge(sc.gpPixelValue)}
            </div>
            ${renderDistBar(sc.districtSummary)}
          </div>
        `;
      })
      .join("");

    const adaptsHtml = (crop?.allAdaptationsList || [])
      .map(
        (a) => `
        <li class="acasa-adapt-item">
          <strong>${a.adaptation}</strong>
          <span class="acasa-adapt-group">${a.group || "Adaptation Strategy"}</span>
        </li>`
      )
      .join("");

    const gpOverlays = this.data?.rasterOverlays?.[profile.gpName] || {};
    const overlayOrder = [
      ["vulnerability", "Vulnerability Map"],
      ["exposure", "Exposure Map"],
      ["hazard", "Hazard Map"],
      ["rainfall", "Seasonal Rainfall Map"],
    ];
    const overlaysHtml = overlayOrder
      .map(([key, title]) => {
        const ov = gpOverlays[key];
        if (!ov) return "";
        const checked = this.activeOverlayKey === key ? "checked" : "";
        const rampSpans = (ov.ramp || []).map((c) => `<span style="background:${c}"></span>`).join("");
        return `
          <label class="acasa-raster-toggle">
            <div class="acasa-raster-toggle__row">
              <span>${title}</span>
              <input type="checkbox" class="acasa-overlay-cb" data-overlay-key="${key}" ${checked} />
            </div>
            <div class="acasa-ramp-bar">${rampSpans}</div>
            <div class="acasa-ramp-labels"><span>Very Low</span><span>Medium</span><span>Very High</span></div>
          </label>
        `;
      })
      .join("");

    this.container.innerHTML = `
      <div class="acasa-controls">
        <div class="acasa-field">
          <label for="acasa-gp-select">GP Boundary</label>
          <select id="acasa-gp-select" class="acasa-select">${gpOptions}</select>
        </div>
        <div class="acasa-field">
          <label for="acasa-crop-select">Crop / Commodity</label>
          <select id="acasa-crop-select" class="acasa-select">${cropOptions}</select>
        </div>
        <div class="acasa-field">
          <label for="acasa-scenario-select">Climate Scenario</label>
          <select id="acasa-scenario-select" class="acasa-select">${scenarioOptions}</select>
        </div>
      </div>

      <div class="acasa-card">
        <h4 class="acasa-card__title">ACASA Climate &amp; Risk Maps</h4>
        <div class="acasa-raster-list">
          ${overlaysHtml || `<p class="muted-text">No raster maps available.</p>`}
        </div>
      </div>

      <div class="acasa-card">
        <h4 class="acasa-card__title">
          <span>${profile.gpName} GP Profile</span>
          <span class="acasa-badge">${profile.acasaDistrictName} (ACASA)</span>
        </h4>
        <div class="acasa-source-note">
          District: <strong>${profile.district}</strong> • Area: <strong>${(profile.areaSqKm * 247.105381).toFixed(2)} ac</strong>
          • Centroid: ${profile.centroid[1].toFixed(4)}°N, ${profile.centroid[0].toFixed(4)}°E
        </div>
      </div>

      <div class="acasa-card">
        <h4 class="acasa-card__title">Climate Risks &amp; Hazards (${crop?.commodity || ""})</h4>
        ${risksHtml || `<p class="muted-text">No risk layers available for this selection.</p>`}
      </div>

      <div class="acasa-card">
        <h4 class="acasa-card__title">Recommended Adaptations (${crop?.allAdaptationsList?.length || 0})</h4>
        <ul class="acasa-adapt-list">
          ${adaptsHtml || `<li class="muted-text">No adaptations listed.</li>`}
        </ul>
      </div>

      <div class="acasa-card">
        <h4 class="acasa-card__title">Andhra Pradesh Climate Projections</h4>
        <div class="acasa-trend-grid">
          <div class="acasa-trend-item">
            <span>Rainfall (mm)</span>
            <strong>${trends.precipitation?.baseline_1984_2013 ?? "--"}</strong>
            <span>SSP245 2050s: ${trends.precipitation?.ssp245_2050s ?? "--"}</span>
          </div>
          <div class="acasa-trend-item">
            <span>Max Temp (°C)</span>
            <strong>${trends.tmax?.baseline_1984_2013 ?? "--"}</strong>
            <span>SSP245 2050s: ${trends.tmax?.ssp245_2050s ?? "--"}</span>
          </div>
          <div class="acasa-trend-item">
            <span>Min Temp (°C)</span>
            <strong>${trends.tmin?.baseline_1984_2013 ?? "--"}</strong>
            <span>SSP245 2050s: ${trends.tmin?.ssp245_2050s ?? "--"}</span>
          </div>
        </div>
      </div>

      <div class="acasa-source-note">
        Data extracted from <a href="https://icar-acasa.in/dashboard" target="_blank" rel="noopener">ICAR-ACASA India Dashboard</a>
        (BISA-CIMMYT &amp; ICAR). Talamarlavandla Palle (Sri Sathya Sai) maps to ACASA's undivided Anantapur district dataset.
      </div>
    `;

    document.getElementById("acasa-gp-select")?.addEventListener("change", (e) => {
      this.setGp(e.target.value);
    });
    document.getElementById("acasa-crop-select")?.addEventListener("change", (e) => {
      this.selectedCropId = Number(e.target.value);
      this.render();
    });
    document.getElementById("acasa-scenario-select")?.addEventListener("change", (e) => {
      this.selectedScenario = e.target.value;
      this.render();
    });
    this.container.querySelectorAll(".acasa-overlay-cb").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const key = e.target.dataset.overlayKey;
        const isChecked = e.target.checked;
        this.container.querySelectorAll(".acasa-overlay-cb").forEach((other) => {
          if (other !== e.target) other.checked = false;
        });
        this._toggleOverlay(key, isChecked);
      });
    });
  }
}
