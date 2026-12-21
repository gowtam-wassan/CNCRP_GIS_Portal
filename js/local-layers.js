/**
 * Local Vector (GeoJSON) and Raster (QML/VAT-styled PNG overlay) catalog, styles, and legend definitions.
 */

export const LOCAL_CATEGORIES = [
  "Administrative Boundaries",
  "Hydrogeology & Geology",
  "Land Cover & Degradation",
  "Soil Properties",
  "ACASA Climate & Risk Maps",
  "ACASA Climatology",
  "ACASA Vulnerability",
  "ACASA Indices",
  "ACASA Adaptations"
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
    "category": "ACASA Climate & Risk Maps",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_combined_vulnerability.png",
    "description": "Combined ICAR-ACASA Vulnerability Index raster map (Chittoor & Anantapur / Sri Sathya Sai).",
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
    }
  },
  {
    "id": "acasa_combined_exposure",
    "name": "Exposure Index",
    "category": "ACASA Climate & Risk Maps",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_combined_exposure.png",
    "description": "Combined ICAR-ACASA Exposure Index raster map (Chittoor & Anantapur / Sri Sathya Sai).",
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
    }
  },
  {
    "id": "acasa_combined_hazard",
    "name": "Hazard Index",
    "category": "ACASA Climate & Risk Maps",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_combined_hazard.png",
    "description": "Combined ICAR-ACASA Hazard Index raster map (Chittoor & Anantapur / Sri Sathya Sai).",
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
    }
  },
  {
    "id": "acasa_combined_rainfall",
    "name": "Seasonal Rainfall",
    "category": "ACASA Climate & Risk Maps",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_combined_rainfall.png",
    "description": "Combined ICAR-ACASA Seasonal Rainfall raster map (Chittoor & Anantapur / Sri Sathya Sai).",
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
    }
  },
  {
    "id": "acasa_risk_2",
    "name": "Maximum Temperature",
    "category": "ACASA Climatology",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_2.png",
    "description": "ICAR-ACASA Maximum Temperature (Climatology) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_risk_3",
    "name": "Minimum Temperature",
    "category": "ACASA Climatology",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_3.png",
    "description": "ICAR-ACASA Minimum Temperature (Climatology) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_risk_9",
    "name": "Irrigation",
    "category": "ACASA Vulnerability",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_9.png",
    "description": "ICAR-ACASA Irrigation (Vulnerability) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_risk_10",
    "name": "Volumetric Soil Water",
    "category": "ACASA Vulnerability",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_10.png",
    "description": "ICAR-ACASA Volumetric Soil Water (Vulnerability) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_risk_11",
    "name": "Income",
    "category": "ACASA Vulnerability",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_11.png",
    "description": "ICAR-ACASA Income (Vulnerability) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_risk_12",
    "name": "Rural infrastructure",
    "category": "ACASA Vulnerability",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_12.png",
    "description": "ICAR-ACASA Rural infrastructure (Vulnerability) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_risk_14",
    "name": "Socio-economic Development Indicator",
    "category": "ACASA Vulnerability",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_14.png",
    "description": "ICAR-ACASA Socio-economic Development Indicator (Vulnerability) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_risk_20",
    "name": "Risk Index",
    "category": "ACASA Indices",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_risk_20.png",
    "description": "ICAR-ACASA Risk Index (Indices) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_adaptation_112",
    "name": "Adaptation: Stress tolerant varieties",
    "category": "ACASA Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_112.png",
    "description": "ICAR-ACASA Adaptation: Stress tolerant varieties (Adaptations) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_adaptation_113",
    "name": "Adaptation: Broadbed and furrow",
    "category": "ACASA Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_113.png",
    "description": "ICAR-ACASA Adaptation: Broadbed and furrow (Adaptations) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_adaptation_114",
    "name": "Adaptation: Fertilizer intensification",
    "category": "ACASA Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_114.png",
    "description": "ICAR-ACASA Adaptation: Fertilizer intensification (Adaptations) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_adaptation_115",
    "name": "Adaptation: Precision fertilizer management",
    "category": "ACASA Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_115.png",
    "description": "ICAR-ACASA Adaptation: Precision fertilizer management (Adaptations) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_adaptation_116",
    "name": "Adaptation: Supplemental irrigation",
    "category": "ACASA Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_116.png",
    "description": "ICAR-ACASA Adaptation: Supplemental irrigation (Adaptations) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_adaptation_117",
    "name": "Adaptation: Sprinkler irrigation",
    "category": "ACASA Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_117.png",
    "description": "ICAR-ACASA Adaptation: Sprinkler irrigation (Adaptations) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_adaptation_118",
    "name": "Adaptation: Precision water management  (Drip irrigation)",
    "category": "ACASA Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_118.png",
    "description": "ICAR-ACASA Adaptation: Precision water management  (Drip irrigation) (Adaptations) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_adaptation_119",
    "name": "Adaptation: ICT  linked management",
    "category": "ACASA Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_119.png",
    "description": "ICAR-ACASA Adaptation: ICT  linked management (Adaptations) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  },
  {
    "id": "acasa_adaptation_120",
    "name": "Adaptation: Crop insurance",
    "category": "ACASA Adaptations",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/acasa_adaptation_120.png",
    "description": "ICAR-ACASA Adaptation: Crop insurance (Adaptations) for Chittoor & Anantapur / Sri Sathya Sai.",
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
    }
  }
];
