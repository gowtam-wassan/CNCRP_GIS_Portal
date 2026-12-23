/**
 * Local Vector (GeoJSON) and Raster (QML/VAT-styled PNG overlay) catalog, styles, and legend definitions.
 */

export const LOCAL_CATEGORIES = [
  "Administrative Boundaries",
  "Rural Works & Assets",
  "Hydrogeology & Geology",
  "Hydrology & Water",
  "Land Cover & Degradation",
  "Soil Properties",
  "Climate & Risk Maps",
  "Climatology",
  "Vulnerability",
  "Indices",
  "Adaptations"
];

export const LOCAL_LAYERS = [
  {
    "id": "gp_boundaries",
    "name": "GP Boundaries",
    "category": "Administrative Boundaries",
    "type": "vector",
    "geometryType": "polygon",
    "url": "assets/vectors/GP_Boundary.geojson",
    "description": "Gram Panchayat (GP) administrative boundaries for CNCRP Block 1.",
    "default_visible": true,
    "opacity": 1,
    "crs": "EPSG:4326",
    "labelField": "Name",
    "style": {
      "mode": "single",
      "noFill": true,
      "color": "#ffffff",
      "outlineColor": "#ffffff",
      "outlineWidth": 2.8
    },
    "legend": {
      "items": [
        {
          "label": "GP Boundary",
          "color": "transparent",
          "stroke": "#ffffff"
        }
      ]
    }
  },
  {
    "id": "village_points",
    "name": "Village Points",
    "category": "Administrative Boundaries",
    "type": "vector",
    "geometryType": "point",
    "url": "assets/vectors/Village_Points.geojson",
    "description": "Village point locations with household counts from CNCRP_block1.csv.",
    "default_visible": true,
    "opacity": 0.95,
    "crs": "EPSG:4326",
    "labelField": "Village",
    "style": {
      "mode": "single",
      "color": "#ef4444",
      "radius": 6,
      "strokeColor": "#ffffff",
      "strokeWidth": 1.5
    },
    "legend": {
      "items": [
        {
          "label": "Village Point",
          "color": "#ef4444",
          "stroke": "#ffffff"
        }
      ]
    }
  },
  {
    "id": "mgnrega",
    "name": "MGNREGA",
    "category": "Rural Works & Assets",
    "type": "vector",
    "geometryType": "point",
    "url": "assets/vectors/MGNREGA.geojson",
    "description": "Geo-tagged MGNREGA works across Kanduru and Talamarlavandla Palle GPs (1,554 works) categorized by work category.",
    "source": "Gram Manchitra (https://grammanchitra.gov.in)",
    "default_visible": false,
    "opacity": 0.9,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "work_cat_name",
      "categories": [
        {
          "value": "Water Conservation and Water Harvesting",
          "label": "Water Conservation & Harvesting",
          "color": "#0284c7"
        },
        {
          "value": "Renovation of traditional water bodies",
          "label": "Renovation of Traditional Water Bodies",
          "color": "#0ea5e9"
        },
        {
          "value": "Micro Irrigation Works",
          "label": "Micro Irrigation Works",
          "color": "#06b6d4"
        },
        {
          "value": "Drought Proofing",
          "label": "Drought Proofing",
          "color": "#16a34a"
        },
        {
          "value": "Land Development",
          "label": "Land Development",
          "color": "#84cc16"
        },
        {
          "value": "Works on Individuals Land (Category IV)",
          "label": "Works on Individuals Land (Cat IV)",
          "color": "#eab308"
        },
        {
          "value": "Rural Connectivity",
          "label": "Rural Connectivity",
          "color": "#f97316"
        },
        {
          "value": "Rural Sanitation",
          "label": "Rural Sanitation",
          "color": "#a855f7"
        },
        {
          "value": "Anganwadi/Other Rural Infrastructure",
          "label": "Anganwadi / Rural Infrastructure",
          "color": "#ec4899"
        },
        {
          "value": "Fisheries",
          "label": "Fisheries",
          "color": "#14b8a6"
        }
      ],
      "defaultColor": "#64748b",
      "radius": 5,
      "strokeColor": "#ffffff",
      "strokeWidth": 1.2
    },
    "legend": {
      "items": [
        {
          "label": "Water Conservation & Harvesting",
          "color": "#0284c7"
        },
        {
          "label": "Renovation of Traditional Water Bodies",
          "color": "#0ea5e9"
        },
        {
          "label": "Micro Irrigation Works",
          "color": "#06b6d4"
        },
        {
          "label": "Drought Proofing",
          "color": "#16a34a"
        },
        {
          "label": "Land Development",
          "color": "#84cc16"
        },
        {
          "label": "Works on Individuals Land (Cat IV)",
          "color": "#eab308"
        },
        {
          "label": "Rural Connectivity",
          "color": "#f97316"
        },
        {
          "label": "Rural Sanitation",
          "color": "#a855f7"
        },
        {
          "label": "Anganwadi / Rural Infrastructure",
          "color": "#ec4899"
        },
        {
          "label": "Fisheries",
          "color": "#14b8a6"
        }
      ]
    }
  },
  {
    "id": "geological_lineament",
    "name": "Geological Lineament",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "line",
    "url": "assets/vectors/Geological_Lineament.geojson",
    "description": "Geological lineaments categorized by symid from Geological_Lineament.qml.",
    "default_visible": false,
    "opacity": 0.9,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "symid",
      "categories": [
        {
          "value": "121211",
          "label": "121211",
          "color": "#cc5b5b"
        },
        {
          "value": "121212",
          "label": "121212",
          "color": "#4e7ef2"
        },
        {
          "value": "121312",
          "label": "121312",
          "color": "#88cc28"
        },
        {
          "value": "121511",
          "label": "121511",
          "color": "#f26de1"
        },
        {
          "value": "121512",
          "label": "121512",
          "color": "#42ccb4"
        }
      ],
      "defaultColor": "#bbbbbb",
      "lineWidth": 2
    },
    "legend": {
      "items": [
        {
          "label": "121211",
          "color": "#cc5b5b"
        },
        {
          "label": "121212",
          "color": "#4e7ef2"
        },
        {
          "label": "121312",
          "color": "#88cc28"
        },
        {
          "label": "121511",
          "color": "#f26de1"
        },
        {
          "label": "121512",
          "color": "#42ccb4"
        },
        {
          "label": "Other / blank",
          "color": "#bbbbbb"
        }
      ]
    }
  },
  {
    "id": "geology_2m",
    "name": "Geology (2M)",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "polygon",
    "url": "assets/vectors/Geology_2M.geojson",
    "description": "Regional geology (1:2M) categorized by index_ from Geology_2M.qml.",
    "default_visible": false,
    "opacity": 0.65,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "index_",
      "categories": [
        {
          "value": "KADIRI Gp. (DHARWAR SGp.)",
          "label": "KADIRI Gp. (DHARWAR SGp.)",
          "color": "#cc5b5b"
        },
        {
          "value": "PENINSULAR GNEISSIC COMPLEX-II  (GNEISS DOMINATED)",
          "label": "PENINSULAR GNEISSIC COMPLEX-II (GNEISS DOMINATED)",
          "color": "#4e7ef2"
        }
      ],
      "defaultColor": "#bbbbbb",
      "outlineColor": "#3c3c3c",
      "outlineWidth": 0.8
    },
    "legend": {
      "items": [
        {
          "label": "KADIRI Gp. (DHARWAR SGp.)",
          "color": "#cc5b5b"
        },
        {
          "label": "PENINSULAR GNEISSIC COMPLEX-II (GNEISS DOMINATED)",
          "color": "#4e7ef2"
        },
        {
          "label": "Other / blank",
          "color": "#bbbbbb"
        }
      ]
    }
  },
  {
    "id": "geomorphology_250k",
    "name": "Geomorphology (250K)",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "polygon",
    "url": "assets/vectors/Geomorphology_250K.geojson",
    "description": "Geomorphological units (1:250K) categorized by descriptio from Geomorphology_250K.qml.",
    "default_visible": false,
    "opacity": 0.65,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "descriptio",
      "categories": [
        {
          "value": "Low Dissected Structural Hills and Valleys",
          "label": "Low Dissected Structural Hills and Valleys",
          "color": "#cc5b5b"
        },
        {
          "value": "Moderately Dissected Denudational Hills and Valleys",
          "label": "Moderately Dissected Denudational Hills and Valleys",
          "color": "#4e7ef2"
        },
        {
          "value": "Pediment Pediplain Complex",
          "label": "Pediment Pediplain Complex",
          "color": "#88cc28"
        },
        {
          "value": "River",
          "label": "River",
          "color": "#f26de1"
        },
        {
          "value": "Waterbodies - unclassified",
          "label": "Waterbodies - unclassified",
          "color": "#42ccb4"
        }
      ],
      "defaultColor": "#bbbbbb",
      "outlineColor": "#3c3c3c",
      "outlineWidth": 0.8
    },
    "legend": {
      "items": [
        {
          "label": "Low Dissected Structural Hills and Valleys",
          "color": "#cc5b5b"
        },
        {
          "label": "Moderately Dissected Denudational Hills and Valleys",
          "color": "#4e7ef2"
        },
        {
          "label": "Pediment Pediplain Complex",
          "color": "#88cc28"
        },
        {
          "label": "River",
          "color": "#f26de1"
        },
        {
          "label": "Waterbodies - unclassified",
          "color": "#42ccb4"
        },
        {
          "label": "Other / blank",
          "color": "#bbbbbb"
        }
      ]
    }
  },
  {
    "id": "gwr_au_2020",
    "name": "Groundwater Assessment (GWR 2020)",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "polygon",
    "url": "assets/vectors/GWR_AU_2020.geojson",
    "description": "Groundwater resource assessment units (2020) categorized by CLASS from GWR_AU_2020.qml.",
    "default_visible": false,
    "opacity": 0.65,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "CLASS",
      "categories": [
        {
          "value": "Over Exploited",
          "label": "Over Exploited",
          "color": "#cc5b5b"
        },
        {
          "value": "Safe",
          "label": "Safe",
          "color": "#4e7ef2"
        },
        {
          "value": "Semi-Critical",
          "label": "Semi-Critical",
          "color": "#88cc28"
        }
      ],
      "defaultColor": "#bbbbbb",
      "outlineColor": "#3c3c3c",
      "outlineWidth": 0.8
    },
    "legend": {
      "items": [
        {
          "label": "Over Exploited",
          "color": "#cc5b5b"
        },
        {
          "label": "Safe",
          "color": "#4e7ef2"
        },
        {
          "label": "Semi-Critical",
          "color": "#88cc28"
        },
        {
          "label": "Other / blank",
          "color": "#bbbbbb"
        }
      ]
    }
  },
  {
    "id": "lithology_50k",
    "name": "Lithology (50K)",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "polygon",
    "url": "assets/vectors/Lithology_50K.geojson",
    "description": "Lithological units (1:50K) categorized by lithologic from Lithology_50K.qml.",
    "default_visible": false,
    "opacity": 0.7,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "lithologic",
      "categories": [
        {
          "value": "GREY BIOTITE GNEISS",
          "label": "GREY BIOTITE GNEISS",
          "color": "#3916e7"
        },
        {
          "value": "GREY HORNBLENDE BIOTITE GNEISS",
          "label": "GREY HORNBLENDE BIOTITE GNEISS",
          "color": "#77cecd"
        },
        {
          "value": "GREY HORNBLENDE GRANITE",
          "label": "GREY HORNBLENDE GRANITE",
          "color": "#c5d479"
        },
        {
          "value": "META-BASALT",
          "label": "META-BASALT",
          "color": "#af23d9"
        },
        {
          "value": "META-RHYODACITE",
          "label": "META-RHYODACITE",
          "color": "#e93daa"
        },
        {
          "value": "META-RHYOLITE",
          "label": "META-RHYOLITE",
          "color": "#e38f21"
        },
        {
          "value": "MIGMATITE GNEISS",
          "label": "MIGMATITE GNEISS",
          "color": "#1875f0"
        },
        {
          "value": "QUARTZ FELDSPAR PORPHYRY",
          "label": "QUARTZ FELDSPAR PORPHYRY",
          "color": "#4eee1e"
        },
        {
          "value": "QUARTZ VEIN/REEF",
          "label": "QUARTZ VEIN/REEF",
          "color": "#3bd774"
        }
      ],
      "defaultColor": "#bbbbbb",
      "outlineColor": "#232323",
      "outlineWidth": 0.8
    },
    "legend": {
      "items": [
        {
          "label": "GREY BIOTITE GNEISS",
          "color": "#3916e7"
        },
        {
          "label": "GREY HORNBLENDE BIOTITE GNEISS",
          "color": "#77cecd"
        },
        {
          "label": "GREY HORNBLENDE GRANITE",
          "color": "#c5d479"
        },
        {
          "label": "META-BASALT",
          "color": "#af23d9"
        },
        {
          "label": "META-RHYODACITE",
          "color": "#e93daa"
        },
        {
          "label": "META-RHYOLITE",
          "color": "#e38f21"
        },
        {
          "label": "MIGMATITE GNEISS",
          "color": "#1875f0"
        },
        {
          "label": "QUARTZ FELDSPAR PORPHYRY",
          "color": "#4eee1e"
        },
        {
          "label": "QUARTZ VEIN/REEF",
          "color": "#3bd774"
        }
      ]
    }
  },
  {
    "id": "major_aquifers",
    "name": "Major Aquifers",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "polygon",
    "url": "assets/vectors/Major_Aquifers.geojson",
    "description": "Major aquifer systems categorized by aquifer from Major_Aquifers.qml.",
    "default_visible": false,
    "opacity": 0.65,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "aquifer",
      "categories": [
        {
          "value": "Basement Gneissic Complex",
          "label": "Basement Gneissic Complex",
          "color": "#cc5b5b"
        },
        {
          "value": "Gneiss",
          "label": "Gneiss",
          "color": "#4e7ef2"
        }
      ],
      "defaultColor": "#bbbbbb",
      "outlineColor": "#3c3c3c",
      "outlineWidth": 0.8
    },
    "legend": {
      "items": [
        {
          "label": "Basement Gneissic Complex",
          "color": "#cc5b5b"
        },
        {
          "label": "Gneiss",
          "color": "#4e7ef2"
        },
        {
          "label": "Other / blank",
          "color": "#bbbbbb"
        }
      ]
    }
  },
  {
    "id": "drainage_network",
    "name": "Drainage Network",
    "category": "Hydrology & Water",
    "type": "vector",
    "geometryType": "line",
    "url": "assets/vectors/Drainage_Network.geojson",
    "description": "Stream and drainage network classified by stream order (ORDER 1–5).",
    "default_visible": false,
    "opacity": 0.9,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "ORDER",
      "categories": [
        {
          "value": 1,
          "label": "Order 1 (Headwater)",
          "color": "#7dd3fc"
        },
        {
          "value": 2,
          "label": "Order 2",
          "color": "#38bdf8"
        },
        {
          "value": 3,
          "label": "Order 3",
          "color": "#0284c7"
        },
        {
          "value": 4,
          "label": "Order 4",
          "color": "#1d4ed8"
        },
        {
          "value": 5,
          "label": "Order 5",
          "color": "#1e3a8a"
        }
      ],
      "defaultColor": "#38bdf8",
      "lineWidthProperty": "ORDER"
    },
    "legend": {
      "items": [
        {
          "label": "Stream Order 1",
          "color": "#7dd3fc"
        },
        {
          "label": "Stream Order 2",
          "color": "#38bdf8"
        },
        {
          "label": "Stream Order 3",
          "color": "#0284c7"
        },
        {
          "label": "Stream Order 4",
          "color": "#1d4ed8"
        },
        {
          "label": "Stream Order 5",
          "color": "#1e3a8a"
        }
      ]
    }
  },
  {
    "id": "watersheds",
    "name": "Watersheds",
    "category": "Hydrology & Water",
    "type": "vector",
    "geometryType": "polygon",
    "url": "assets/vectors/Watershed.geojson",
    "description": "Watershed boundaries styled from Watersheds.qml with watershed codes.",
    "default_visible": false,
    "opacity": 1,
    "crs": "EPSG:4326",
    "labelField": "wsconc",
    "style": {
      "mode": "single",
      "noFill": true,
      "color": "#8b4513",
      "outlineColor": "#8b4513",
      "outlineWidth": 2
    },
    "legend": {
      "items": [
        {
          "label": "Watershed Boundary",
          "color": "transparent",
          "stroke": "#8b4513"
        }
      ]
    }
  },
  {
    "id": "land_degradation",
    "name": "Land Degradation (2015-16)",
    "category": "Land Cover & Degradation",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/land_degradation.png",
    "description": "Land degradation classes styled from Land_Degradation_2015_16.qml & Land_degradtion.vat.dbf.",
    "default_visible": false,
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        78.138834,
        13.989306
      ],
      [
        78.795332,
        13.989306
      ],
      [
        78.795332,
        13.524802
      ],
      [
        78.138834,
        13.524802
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Water Erosion -Sheet erosion - Slight",
          "color": "#cc5b5b"
        },
        {
          "label": "Anthropogenic -Mining and dump areas",
          "color": "#4e7ef2"
        },
        {
          "label": "Water Erosion -Sheet erosion - Moderate",
          "color": "#88cc28"
        },
        {
          "label": "Salinisation / Alkalisation -Sodic - Moderate",
          "color": "#f26de1"
        },
        {
          "label": "Water Erosion -Sheet erosion - Severe",
          "color": "#42ccb4"
        },
        {
          "label": "Salinisation / Alkalisation -Sodic - Slight",
          "color": "#f29930"
        },
        {
          "label": "Others -Barren rocky / Stony waste",
          "color": "#775bcc"
        },
        {
          "label": "Salinisation / Alkalisation -Sodic - Severe",
          "color": "#55f24e"
        }
      ]
    }
  },
  {
    "id": "lulc_2025_2026",
    "name": "LULC (2025-26)",
    "category": "Land Cover & Degradation",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/lulc_2025_2026.png",
    "description": "Land Use / Land Cover (2025–26) styled from LULC_2025_26.qml.txt.",
    "default_visible": false,
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        78.130612,
        13.991081
      ],
      [
        78.80372,
        13.991081
      ],
      [
        78.80372,
        13.523148
      ],
      [
        78.130612,
        13.523148
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Built Up",
          "color": "#ff0000"
        },
        {
          "label": "Kharif Water",
          "color": "#74ccf4"
        },
        {
          "label": "Kharif & Rabi Water",
          "color": "#1ca3ec"
        },
        {
          "label": "Kharif, Rabi & Zaid Water",
          "color": "#0f5e9c"
        },
        {
          "label": "Crops",
          "color": "#f1c232"
        },
        {
          "label": "Trees",
          "color": "#38761d"
        },
        {
          "label": "Barren Land",
          "color": "#a9a9a9"
        },
        {
          "label": "Single Kharif Cropping",
          "color": "#bad93e"
        },
        {
          "label": "Single Non-Kharif Cropping",
          "color": "#f59d22"
        },
        {
          "label": "Double Cropping",
          "color": "#ff9371"
        },
        {
          "label": "Triple / Annual / Perennial Cropping",
          "color": "#b3561d"
        },
        {
          "label": "Shrubs & Scrubs",
          "color": "#a9a9a9"
        }
      ]
    }
  },
  {
    "id": "soil_depth",
    "name": "Soil Depth",
    "category": "Soil Properties",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/soil_depth.png",
    "description": "Soil depth classes styled from Soil_Depth.qml.",
    "default_visible": false,
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        78.138794,
        13.989459
      ],
      [
        78.795122,
        13.989459
      ],
      [
        78.795122,
        13.524737
      ],
      [
        78.138794,
        13.524737
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "4. Deep, Moderately deep, slightly/moderately shallow (depth>50cm)",
          "color": "#4e7ef2"
        },
        {
          "label": "3. Shallow (25-50cm)",
          "color": "#cc5b5b"
        }
      ]
    }
  },
  {
    "id": "soil_erosion",
    "name": "Soil Erosion",
    "category": "Soil Properties",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/soil_erosion.png",
    "description": "Soil erosion severity classes styled from Soil_Erosion.qml & SOILEROSION.tif.vat.dbf.",
    "default_visible": false,
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        78.138794,
        13.989459
      ],
      [
        78.795122,
        13.989459
      ],
      [
        78.795122,
        13.524737
      ],
      [
        78.138794,
        13.524737
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "1. None to slight, slight",
          "color": "#cc5b5b"
        },
        {
          "label": "2. Moderate",
          "color": "#4e7ef2"
        },
        {
          "label": "3. Severe",
          "color": "#88cc28"
        },
        {
          "label": "4. Very severe, gullied",
          "color": "#d73027"
        }
      ]
    }
  },
  {
    "id": "soil_productivity",
    "name": "Soil Productivity",
    "category": "Soil Properties",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/soil_productivity.png",
    "description": "Soil productivity classes styled from Soil_Productivity.qml & SOILPRODUCTIVITY.tif.vat.dbf.",
    "default_visible": false,
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        78.138794,
        13.989459
      ],
      [
        78.795122,
        13.989459
      ],
      [
        78.795122,
        13.524737
      ],
      [
        78.138794,
        13.524737
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "1. NON PRODUCTIVE",
          "color": "#414287"
        },
        {
          "label": "2. LOW PRODUCTIVE",
          "color": "#2a768e"
        },
        {
          "label": "3. MODERATELY LOW PRODUCTIVE",
          "color": "#24aa83"
        },
        {
          "label": "4. MODERATELY PRODUCTIVE",
          "color": "#7cd250"
        },
        {
          "label": "5. HIGHLY PRODUCTIVE",
          "color": "#fde725"
        }
      ]
    }
  },
  {
    "id": "soil_slope",
    "name": "Soil Slope",
    "category": "Soil Properties",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/soil_slope.png",
    "description": "Soil slope classes styled from Soil_Slope.qml.",
    "default_visible": false,
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        78.138794,
        13.989459
      ],
      [
        78.795122,
        13.989459
      ],
      [
        78.795122,
        13.524737
      ],
      [
        78.138794,
        13.524737
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "1. Level to very gently sloping",
          "color": "#cc5b5b"
        },
        {
          "label": "2. Gently sloping",
          "color": "#4e7ef2"
        },
        {
          "label": "3. Moderately sloping",
          "color": "#88cc28"
        }
      ]
    }
  },
  {
    "id": "soil_texture",
    "name": "Soil Texture",
    "category": "Soil Properties",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/soil_texture.png",
    "description": "Soil texture classes styled from Soil_Texture.qml.",
    "default_visible": false,
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        78.138794,
        13.989459
      ],
      [
        78.795122,
        13.989459
      ],
      [
        78.795122,
        13.524737
      ],
      [
        78.138794,
        13.524737
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "1. Fine texture",
          "color": "#cc5b5b"
        },
        {
          "label": "4. Rocky and non soil",
          "color": "#4e7ef2"
        }
      ]
    }
  },
  {
    "id": "acasa_combined_vulnerability",
    "name": "Vulnerability Index",
    "category": "Climate & Risk Maps",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_combined_vulnerability.png",
    "description": "Composite index of weighted vulnerabilities (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#059212"
        },
        {
          "label": "Low",
          "color": "#00FF00"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#FFA500"
        },
        {
          "label": "Very High",
          "color": "#FF0000"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_combined_vulnerability.json",
    "unit": "Index (1-5)",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_combined_exposure",
    "name": "Exposure Index",
    "category": "Climate & Risk Maps",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_combined_exposure.png",
    "description": "Involves mapping commodity-specific density and creating an integrated index using Z-score normalization (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#059212"
        },
        {
          "label": "Low",
          "color": "#00FF00"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#FFA500"
        },
        {
          "label": "Very High",
          "color": "#FF0000"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_combined_exposure.json",
    "unit": "Index (1-5)",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_combined_hazard",
    "name": "Hazard Index",
    "category": "Climate & Risk Maps",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_combined_hazard.png",
    "description": "Composite index of weighted hazards (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#059212"
        },
        {
          "label": "Low",
          "color": "#00FF00"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#FFA500"
        },
        {
          "label": "Very High",
          "color": "#FF0000"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_combined_hazard.json",
    "unit": "Index (1-5)",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_combined_rainfall",
    "name": "Seasonal Rainfall",
    "category": "Climate & Risk Maps",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_combined_rainfall.png",
    "description": "Baseline (1984–2013) seasonal rainfall climatology during the crop growing season (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754057,
        15.280899
      ],
      [
        80.099875,
        15.280899
      ],
      [
        80.099875,
        12.58427
      ],
      [
        76.754057,
        12.58427
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#d0e6f7"
        },
        {
          "label": "Low",
          "color": "#8cbfe3"
        },
        {
          "label": "Medium",
          "color": "#4fa0d5"
        },
        {
          "label": "High",
          "color": "#2b75b3"
        },
        {
          "label": "Very High",
          "color": "#08306b"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_combined_rainfall.json",
    "unit": "mm / Class",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_risk_2",
    "name": "Maximum Temperature",
    "category": "Climatology",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_2.png",
    "description": "Baseline (1984–2013) maximum temperature climatology during the crop growing season (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754057,
        15.280899
      ],
      [
        80.099875,
        15.280899
      ],
      [
        80.099875,
        12.58427
      ],
      [
        76.754057,
        12.58427
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#059212"
        },
        {
          "label": "Low",
          "color": "#00FF00"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#FFA500"
        },
        {
          "label": "Very High",
          "color": "#FF0000"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_risk_2.json",
    "unit": "°C / Class",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_risk_3",
    "name": "Minimum Temperature",
    "category": "Climatology",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_3.png",
    "description": "Baseline (1984–2013) minimum temperature climatology during the crop growing season (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754057,
        15.280899
      ],
      [
        80.099875,
        15.280899
      ],
      [
        80.099875,
        12.58427
      ],
      [
        76.754057,
        12.58427
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#059212"
        },
        {
          "label": "Low",
          "color": "#00FF00"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#FFA500"
        },
        {
          "label": "Very High",
          "color": "#FF0000"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_risk_3.json",
    "unit": "°C / Class",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_risk_9",
    "name": "Irrigation",
    "category": "Vulnerability",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_9.png",
    "description": "Percentage of crop area under irrigation (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754057,
        15.280899
      ],
      [
        80.099875,
        15.280899
      ],
      [
        80.099875,
        12.58427
      ],
      [
        76.754057,
        12.58427
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#FF0000"
        },
        {
          "label": "Low",
          "color": "#FFA500"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#00FF00"
        },
        {
          "label": "Very High",
          "color": "#059212"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_risk_9.json",
    "unit": "%",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_risk_10",
    "name": "Volumetric Soil Water",
    "category": "Vulnerability",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_10.png",
    "description": "Ratio of the volume of water contained in soil to the total volume of that soil (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754057,
        15.280899
      ],
      [
        80.099875,
        15.280899
      ],
      [
        80.099875,
        12.58427
      ],
      [
        76.754057,
        12.58427
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#FF0000"
        },
        {
          "label": "Low",
          "color": "#FFA500"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#00FF00"
        },
        {
          "label": "Very High",
          "color": "#059212"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_risk_10.json",
    "unit": "m³/m³",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_risk_11",
    "name": "Income",
    "category": "Vulnerability",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_11.png",
    "description": "Agricultural Gross Domestic Product (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754057,
        15.280899
      ],
      [
        80.099875,
        15.280899
      ],
      [
        80.099875,
        12.58427
      ],
      [
        76.754057,
        12.58427
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#FF0000"
        },
        {
          "label": "Low",
          "color": "#FFA500"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#00FF00"
        },
        {
          "label": "Very High",
          "color": "#059212"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_risk_11.json",
    "unit": "Index",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_risk_12",
    "name": "Rural infrastructure",
    "category": "Vulnerability",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_12.png",
    "description": "Represented using nightlight luminosity data (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754057,
        15.280899
      ],
      [
        80.099875,
        15.280899
      ],
      [
        80.099875,
        12.58427
      ],
      [
        76.754057,
        12.58427
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#FF0000"
        },
        {
          "label": "Low",
          "color": "#FFA500"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#00FF00"
        },
        {
          "label": "Very High",
          "color": "#059212"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_risk_12.json",
    "unit": "Index",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_risk_14",
    "name": "Socio-economic Development Indicator",
    "category": "Vulnerability",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_14.png",
    "description": "Socio-economic development indicator (Human Development Index) (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754057,
        15.280899
      ],
      [
        80.099875,
        15.280899
      ],
      [
        80.099875,
        12.58427
      ],
      [
        76.754057,
        12.58427
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#FF0000"
        },
        {
          "label": "Low",
          "color": "#FFA500"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#00FF00"
        },
        {
          "label": "Very High",
          "color": "#059212"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_risk_14.json",
    "unit": "Index",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_risk_20",
    "name": "Risk Index",
    "category": "Indices",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_20.png",
    "description": "A composite measure combining hazard, vulnerability, and exposure to assess overall climate risk for a commodity (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#059212"
        },
        {
          "label": "Low",
          "color": "#00FF00"
        },
        {
          "label": "Medium",
          "color": "#FFDE4D"
        },
        {
          "label": "High",
          "color": "#FFA500"
        },
        {
          "label": "Very High",
          "color": "#FF0000"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_risk_20.json",
    "unit": "Index (1-5)",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_adaptation_112",
    "name": "Adaptation: Stress tolerant varieties",
    "category": "Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_112.png",
    "description": "Crop varieties to tolerate specific climate stress; here water stress (drought) tolerant varieties (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#A52A2A"
        },
        {
          "label": "Low",
          "color": "#a1d99b"
        },
        {
          "label": "Medium",
          "color": "#31a354"
        },
        {
          "label": "High",
          "color": "#00441b"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_adaptation_112.json",
    "unit": "Suitability",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_adaptation_113",
    "name": "Adaptation: Broadbed and furrow",
    "category": "Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_113.png",
    "description": "A resource conservation technology which involves creating broad raised beds separated by furrows, allowing for better water infiltration, reduced waterlogging, and improved root aeration (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#A52A2A"
        },
        {
          "label": "Low",
          "color": "#a1d99b"
        },
        {
          "label": "Medium",
          "color": "#31a354"
        },
        {
          "label": "High",
          "color": "#00441b"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_adaptation_113.json",
    "unit": "Suitability",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_adaptation_114",
    "name": "Adaptation: Fertilizer intensification",
    "category": "Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_114.png",
    "description": "Fertilizer intensification to meet the nutrient demands for optimal crop growth. In rainfed areas, it is assumed that it is used with supplemental irrigation (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#A52A2A"
        },
        {
          "label": "Low",
          "color": "#a1d99b"
        },
        {
          "label": "Medium",
          "color": "#31a354"
        },
        {
          "label": "High",
          "color": "#00441b"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_adaptation_114.json",
    "unit": "Suitability",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_adaptation_115",
    "name": "Adaptation: Precision fertilizer management",
    "category": "Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_115.png",
    "description": "A high-tech approach using information technology to optimize fertilizer application to match crop nutrient demand. In rainfed areas, it is assumed that it is used with supplemental irrigation (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#A52A2A"
        },
        {
          "label": "Low",
          "color": "#a1d99b"
        },
        {
          "label": "Medium",
          "color": "#31a354"
        },
        {
          "label": "High",
          "color": "#00441b"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_adaptation_115.json",
    "unit": "Suitability",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_adaptation_116",
    "name": "Adaptation: Supplemental irrigation",
    "category": "Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_116.png",
    "description": "Life saving irrigation provided to crops during periods of insufficient rainfall (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#A52A2A"
        },
        {
          "label": "Low",
          "color": "#a1d99b"
        },
        {
          "label": "Medium",
          "color": "#31a354"
        },
        {
          "label": "High",
          "color": "#00441b"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_adaptation_116.json",
    "unit": "Suitability",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_adaptation_117",
    "name": "Adaptation: Sprinkler irrigation",
    "category": "Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_117.png",
    "description": "Pressurized irrigation method that sprays water into the air and distributes it over the soil surface in the form of droplets ensuring uniform water application across the field (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#A52A2A"
        },
        {
          "label": "Low",
          "color": "#a1d99b"
        },
        {
          "label": "Medium",
          "color": "#31a354"
        },
        {
          "label": "High",
          "color": "#00441b"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_adaptation_117.json",
    "unit": "Suitability",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_adaptation_118",
    "name": "Adaptation: Precision water management  (Drip irrigation)",
    "category": "Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_118.png",
    "description": "Drip or trickle irrigation allows water to drip slowly to the roots of plants, either onto the soil surface or directly onto the root zone, through a network of valves, pipes, tubing, and emitters (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#A52A2A"
        },
        {
          "label": "Low",
          "color": "#a1d99b"
        },
        {
          "label": "Medium",
          "color": "#31a354"
        },
        {
          "label": "High",
          "color": "#00441b"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_adaptation_118.json",
    "unit": "Suitability",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_adaptation_119",
    "name": "Adaptation: ICT  linked management",
    "category": "Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_119.png",
    "description": "A modern technological approach that integrates information technology on crop conditions, soil properties, weather, and forecasts to optimize the timing and application of all inputs (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#A52A2A"
        },
        {
          "label": "Low",
          "color": "#a1d99b"
        },
        {
          "label": "Medium",
          "color": "#31a354"
        },
        {
          "label": "High",
          "color": "#00441b"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_adaptation_119.json",
    "unit": "Suitability",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  },
  {
    "id": "acasa_adaptation_120",
    "name": "Adaptation: Crop insurance",
    "category": "Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_120.png",
    "description": "Provision of risk transfer services to farmers against crop losses (ICAR-ACASA).",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "coordinates": [
      [
        76.754089,
        15.254713
      ],
      [
        80.099906,
        15.254713
      ],
      [
        80.099906,
        12.608021
      ],
      [
        76.754089,
        12.608021
      ]
    ],
    "legend": {
      "items": [
        {
          "label": "Very Low",
          "color": "#A52A2A"
        },
        {
          "label": "Low",
          "color": "#a1d99b"
        },
        {
          "label": "Medium",
          "color": "#31a354"
        },
        {
          "label": "High",
          "color": "#00441b"
        }
      ]
    },
    "rawGridUrl": "assets/data/acasa_grids/acasa_adaptation_120.json",
    "unit": "Suitability",
    "source": "ICAR-ACASA India (https://icar-acasa.in)"
  }
];
