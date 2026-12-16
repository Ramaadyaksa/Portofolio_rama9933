// Cadangan daftar proyek. Dipakai kalau link Google Sheets di config.js kosong atau gagal dibuka.
// Cara utama menambah proyek: lewat Google Sheets (lihat PANDUAN.txt).
window.PROJECTS = [
 {
  "id": "jipee",
  "period": "Nov 2026",
  "year": 2026,
  "title": "Geophysical Survey for the New Port at JIPEE",
  "short": "JIPEE Gresik",
  "client": "PT Atryaswascipta Rekayasa",
  "loc": "Gresik, East Java",
  "lon": 112.58,
  "lat": -6.98,
  "role": "Geophysicist",
  "types": [
   "SSS",
   "SBP",
   "Port"
  ],
  "equip": [
   "Side scan sonar EdgeTech 4125",
   "SBP Innomar SES-2000 Compact"
  ],
  "soft": [
   "EdgeTech Discover",
   "SESWIN"
  ],
  "scope": "I ran side scan sonar and parametric sub-bottom profiling for a new port at the Java Integrated Industrial and Port Estate (JIPEE), imaging the seabed surface and the shallow layers beneath it.",
  "skills": [
   "geo"
  ],
  "month": 11,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "pushidros",
  "period": "Sep – Oct 2026",
  "year": 2026,
  "title": "Bathymetry Mapping and SBP Survey, Lombok – Sumbawa",
  "short": "Lombok – Sumbawa",
  "client": "PUSHIDROS TNI AL",
  "loc": "Lombok – Sumbawa, West Nusa Tenggara",
  "lon": 116.75,
  "lat": -8.45,
  "role": "Hydrographic Surveyor / Geophysicist",
  "types": [
   "MBES",
   "SBP",
   "Offshore"
  ],
  "equip": [
   "MBES Teledyne SeaBat T20",
   "SBP Innomar SES-2000 Compact"
  ],
  "soft": [
   "PDS2000",
   "SESWIN",
   "Sonar UI"
  ],
  "scope": "I acquired multibeam bathymetry and sub-bottom profiler data between Lombok and Sumbawa for the Indonesian Navy Hydro-Oceanographic Center.",
  "skills": [
   "hydro",
   "geo"
  ],
  "month": 9,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "natura26",
  "period": "Apr 2026",
  "year": 2026,
  "title": "Bathymetry and Sub-Bottom Profiling Survey, Bintan",
  "short": "Bintan (Natura)",
  "client": "PT Natura Sumber Indonesia",
  "loc": "Bintan, Riau Islands",
  "lon": 104.56,
  "lat": 1.1,
  "role": "Geophysicist / Hydrographic Surveyor",
  "types": [
   "SBES",
   "SBP",
   "Coastal"
  ],
  "equip": [
   "SBES Teledyne Echotrac E20",
   "SBP Innomar SES-2000 Compact"
  ],
  "soft": [
   "Hypack",
   "SESWIN",
   "SonarWiz"
  ],
  "scope": "I combined singlebeam bathymetry with parametric sub-bottom profiling off Bintan, acquiring in Hypack and SESWIN and processing the sub-bottom records in SonarWiz.",
  "skills": [
   "hydro",
   "geo"
  ],
  "month": 4,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "scm",
  "period": "Mar 2026",
  "year": 2026,
  "title": "Bathymetry and Geophysical Study at BR-23W",
  "short": "SCM Routa",
  "client": "PT Sulawesi Cahaya Mineral",
  "loc": "SCM Routa Site, North Konawe, Southeast Sulawesi",
  "lon": 121.9,
  "lat": -3.0,
  "role": "Geophysicist",
  "types": [
   "GPR",
   "Bathymetry",
   "Mine site"
  ],
  "equip": [
   "GPR Cobra Radarteam SE-150"
  ],
  "soft": [
   "Prism2"
  ],
  "scope": "I used ground penetrating radar to map depth and subsurface conditions at the BR-23W area of the SCM Routa nickel site.",
  "skills": [
   "hydro",
   "geo"
  ],
  "month": 3,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "cirata",
  "period": "Nov – Dec 2025",
  "year": 2025,
  "title": "Bathymetry and SBP Survey of Cirata Reservoir",
  "short": "Cirata",
  "client": "PT Powerchina International Indonesia",
  "loc": "Cirata Reservoir, West Java",
  "lon": 107.35,
  "lat": -6.7,
  "role": "Hydrographic Surveyor",
  "types": [
   "MBES",
   "SBP",
   "Reservoir"
  ],
  "equip": [
   "MBES Winghead i7",
   "MBES Hydrotech MS400U",
   "SBP Innomar SES-2000"
  ],
  "soft": [
   "Hydronavi",
   "EIVA"
  ],
  "scope": "I surveyed the Cirata hydropower reservoir with two multibeam systems and a parametric sub-bottom profiler, running acquisition in Hydronavi and EIVA.",
  "skills": [
   "hydro",
   "geo"
  ],
  "month": 11,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "lais",
  "period": "Sep – Oct 2025",
  "year": 2025,
  "title": "Bathymetry Survey of Lais River",
  "short": "Lais River",
  "client": "PT Prima Wiguna Parama",
  "loc": "Palembang, South Sumatra",
  "lon": 104.2,
  "lat": -2.85,
  "role": "Hydrographic Surveyor",
  "types": [
   "SBES",
   "River"
  ],
  "equip": [
   "SBES Teledyne Echotrac E20"
  ],
  "soft": [
   "Hypack"
  ],
  "scope": "I surveyed the Lais River channel with a singlebeam echosounder, from line running to processed depths in Hypack.",
  "skills": [
   "hydro"
  ],
  "month": 9,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "ifishbintan",
  "period": "May 2025",
  "year": 2025,
  "title": "Bathymetry and Sub-Bottom Profiling Survey, Bintan",
  "short": "Bintan (Ifishdeco)",
  "client": "PT Ifishdeco Tbk",
  "loc": "Bintan, Riau Islands",
  "lon": 104.42,
  "lat": 0.98,
  "role": "Geophysicist",
  "types": [
   "SBES",
   "SBP",
   "Coastal"
  ],
  "equip": [
   "SBES Teledyne Echotrac E20",
   "SIG Boomer 2000 SBP"
  ],
  "soft": [
   "Hypack",
   "SonarWiz",
   "ReflexW",
   "Surfer",
   "QGIS"
  ],
  "scope": "I combined singlebeam bathymetry with boomer sub-bottom profiling to map water depth and shallow sediment layers.",
  "skills": [
   "hydro",
   "geo"
  ],
  "month": 5,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "malili25",
  "period": "Feb 2025",
  "year": 2025,
  "title": "Bathymetry Survey using Singlebeam Echosounder, Malili",
  "short": "Malili",
  "client": "PT Ifishdeco Tbk",
  "loc": "Malili, Luwu Timur, South Sulawesi",
  "lon": 121.1,
  "lat": -2.63,
  "role": "Hydrographic Surveyor",
  "types": [
   "SBES",
   "Coastal"
  ],
  "equip": [
   "SBES Teledyne Echotrac E20",
   "DGPS Hemisphere V200"
  ],
  "soft": [
   "Hypack",
   "HydroPro",
   "SBES UI",
   "Surfer",
   "Oasis montaj"
  ],
  "scope": "I ran a singlebeam bathymetric survey with DGPS positioning, from online acquisition through gridding and charting.",
  "skills": [
   "hydro"
  ],
  "month": 2,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "petrosol",
  "period": "Jan 2025",
  "year": 2025,
  "title": "Marine Magnetic Survey for a Wind Farm Turbine Site",
  "short": "South Ujung Kulon",
  "client": "PT Petrosol",
  "loc": "South Ujung Kulon, Banten",
  "lon": 105.45,
  "lat": -6.95,
  "role": "Geophysicist",
  "types": [
   "Marine magnetic",
   "Offshore wind"
  ],
  "equip": [
   "Marine magnetometer Geometrics G-882",
   "DGPS Hemisphere V200"
  ],
  "soft": [
   "HydroPro",
   "MagPro"
  ],
  "scope": "I towed a G-882 caesium magnetometer over a planned wind turbine site to detect magnetic anomalies on and below the seabed.",
  "skills": [
   "geo"
  ],
  "month": 1,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "naturamodel",
  "period": "Apr 2025",
  "year": 2025,
  "title": "Sediment Transport Modelling for Sand Pile Potential",
  "short": "Sand pile study",
  "client": "PT Natura Sumber Indonesia",
  "loc": "Remote desk study",
  "lon": null,
  "lat": null,
  "role": "Oceanographer",
  "types": [
   "Sediment transport",
   "Numerical model"
  ],
  "equip": [],
  "soft": [
   "MIKE Zero",
   "QGIS"
  ],
  "scope": "I modelled sediment transport in MIKE Zero to determine the potential for sand piles to form, and used QGIS for the spatial data and maps.",
  "skills": [
   "model"
  ],
  "month": 4,
  "resp": [
   "Model setup",
   "Data analysis",
   "Maps and figures",
   "Reporting"
  ]
 },
 {
  "id": "busang",
  "period": "Dec 2024",
  "year": 2024,
  "title": "Bathymetry and Hydrology Survey at Busang",
  "short": "Busang",
  "client": "PT Ganeca Environment Service (GES)",
  "loc": "Busang, Kutai Timur, East Kalimantan",
  "lon": 116.4,
  "lat": 0.9,
  "role": "Hydrographic Surveyor",
  "types": [
   "SBES",
   "Hydrology",
   "River"
  ],
  "equip": [
   "SBES Garmin 585",
   "DGPS Hemisphere V200"
  ],
  "soft": [
   "HydroPro",
   "Surfer",
   "Excel"
  ],
  "scope": "I carried out an inland bathymetric survey together with a hydrology survey for an environmental consultant.",
  "skills": [
   "hydro",
   "env"
  ],
  "month": 12,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "malili24",
  "period": "Oct 2024",
  "year": 2024,
  "title": "Sub-Bottom Profiler and Bathymetry Survey, Malili",
  "short": "Malili",
  "client": "PT Ifishdeco Tbk",
  "loc": "Malili, Luwu Timur, South Sulawesi",
  "lon": 121.1,
  "lat": -2.63,
  "role": "Hydrographic Surveyor",
  "types": [
   "SBES",
   "SBP",
   "Coastal"
  ],
  "equip": [
   "SBES Teledyne Echotrac E20",
   "SBP SyQwest StrataBox",
   "DGPS Hemisphere V200"
  ],
  "soft": [
   "HydroPro",
   "ReflexW",
   "Surfer"
  ],
  "scope": "I acquired singlebeam bathymetry and StrataBox sub-bottom data together, in my first campaign for Ifishdeco.",
  "skills": [
   "hydro",
   "geo"
  ],
  "month": 10,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "benoa",
  "period": "Mar 2024",
  "year": 2024,
  "title": "Ocean Modelling for a Metocean Study in Benoa",
  "short": "Benoa",
  "client": "Makara Jaya Marine",
  "loc": "Benoa, Bali",
  "lon": 115.21,
  "lat": -8.75,
  "role": "Oceanographer",
  "types": [
   "Metocean",
   "Numerical model",
   "Port"
  ],
  "equip": [],
  "soft": [
   "MIKE Zero",
   "QGIS"
  ],
  "scope": "I built the ocean model for a metocean study at Benoa in MIKE Zero, with QGIS for model inputs and map output.",
  "skills": [
   "model"
  ],
  "month": 3,
  "resp": [
   "Model setup",
   "Data analysis",
   "Maps and figures",
   "Reporting"
  ]
 },
 {
  "id": "digit",
  "period": "Sep 2023",
  "year": 2023,
  "title": "East Indonesia Bathymetry Data Digitisation",
  "short": "East Indonesia (desk)",
  "client": "PT Reka Elang Inovasi",
  "loc": "Remote desk study, East Indonesia",
  "lon": null,
  "lat": null,
  "role": "Oceanographer",
  "types": [
   "Bathymetry data",
   "GIS"
  ],
  "equip": [],
  "soft": [
   "Global Mapper",
   "GIS",
   "Surfer"
  ],
  "scope": "I digitised and compiled existing bathymetric data for East Indonesian waters into GIS-ready datasets.",
  "skills": [
   "hydro"
  ],
  "month": 9,
  "resp": [
   "Data compilation",
   "Digitisation",
   "QC and validation",
   "GIS deliverables"
  ]
 },
 {
  "id": "rokan",
  "period": "Aug 2023",
  "year": 2023,
  "title": "Side Scan Sonar and Sub-Bottom Profiler Survey, Rokan",
  "short": "Rokan",
  "client": "PT Taksaka Marine Nusantara",
  "loc": "Rokan, Riau",
  "lon": 100.8,
  "lat": 2.1,
  "role": "Geophysicist",
  "types": [
   "SSS",
   "SBP"
  ],
  "equip": [
   "DGPS Hemisphere V200",
   "SBP SyQwest StrataBox",
   "SSS Starfish"
  ],
  "soft": [
   "Hypack",
   "ReflexW",
   "AutoCAD",
   "ArcGIS"
  ],
  "scope": "I ran side scan sonar and sub-bottom profiling to image the seabed and shallow sediment at Rokan.",
  "skills": [
   "geo"
  ],
  "month": 8,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "bangka",
  "period": "May 2023",
  "year": 2023,
  "title": "Bathymetry Survey in Bangka Belitung",
  "short": "Bangka Belitung",
  "client": "PT Tesla Daya Elektrika",
  "loc": "Bangka Belitung",
  "lon": 106.1,
  "lat": -2.2,
  "role": "Hydrographic Surveyor",
  "types": [
   "SBES"
  ],
  "equip": [
   "SBES Teledyne Echotrac E20"
  ],
  "soft": [
   "Global Mapper",
   "Surfer",
   "Oasis montaj"
  ],
  "scope": "I worked on a singlebeam bathymetric survey, including processing, gridding and contouring of the depth data.",
  "skills": [
   "hydro"
  ],
  "month": 5,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "cilacap",
  "period": "Mar – Apr 2023",
  "year": 2023,
  "title": "Ocean Modelling for a Metocean Study in Cilacap",
  "short": "Cilacap",
  "client": "LAPI ITB for PT Pertamina International Shipping",
  "loc": "Cilacap, Central Java",
  "lon": 109.0,
  "lat": -7.73,
  "role": "Oceanographer",
  "types": [
   "Metocean",
   "Numerical model",
   "Port"
  ],
  "equip": [],
  "soft": [
   "MIKE Zero 21",
   "GIS",
   "Surfer",
   "CAD"
  ],
  "scope": "I ran the MIKE Zero 21 ocean model for a metocean study at Cilacap and prepared the maps and figures in GIS, Surfer and CAD.",
  "skills": [
   "model"
  ],
  "month": 3,
  "resp": [
   "Model setup",
   "Data analysis",
   "Maps and figures",
   "Reporting"
  ]
 },
 {
  "id": "tanahkuning",
  "period": "Sep – Oct 2022",
  "year": 2022,
  "title": "Bathymetry and Tidal Survey in Tanah Kuning",
  "short": "Tanah Kuning",
  "client": "PT Indokoei International",
  "loc": "Tanah Kuning, North Kalimantan",
  "lon": 117.45,
  "lat": 2.9,
  "role": "Field Coordinator / Hydrographic Surveyor",
  "types": [
   "SBES",
   "Tide",
   "Coastal"
  ],
  "equip": [
   "Odom Hydrotrac II",
   "DGPS Hemisphere V200s",
   "GPS RTK Trimble",
   "Waterpass",
   "Handheld GPS"
  ],
  "soft": [
   "Hypack",
   "AutoCAD",
   "Oasis montaj",
   "Surfer"
  ],
  "scope": "As field coordinator I led the bathymetric and tidal survey, using RTK and levelling for vertical control.",
  "skills": [
   "hydro",
   "env"
  ],
  "month": 9,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "bebatu",
  "period": "Aug 2022",
  "year": 2022,
  "title": "Echosounding for a Geoelectric Investigation, Bebatu",
  "short": "Bebatu",
  "client": "LAPI ITB for PT Mitra Bara Jaya",
  "loc": "Bebatu, North Kalimantan",
  "lon": 117.0,
  "lat": 3.6,
  "role": "Hydrographic Surveyor",
  "types": [
   "SBES",
   "Support survey"
  ],
  "equip": [
   "Garmin 585 GPS and echosounder",
   "ARES GF Instruments"
  ],
  "soft": [
   "Oasis montaj",
   "Res2DINV",
   "AutoCAD"
  ],
  "scope": "I handled the echosounding within a geoelectric investigation in Bebatu, supplying water depth alongside the resistivity data.",
  "skills": [
   "hydro"
  ],
  "month": 8,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "tanjungcarat",
  "period": "Aug 2022",
  "year": 2022,
  "title": "Sub-Bottom Profiler Survey in Tanjung Carat",
  "short": "Tanjung Carat",
  "client": "Atrya Teknika Konsulindo",
  "loc": "Tanjung Carat, South Sumatra",
  "lon": 104.85,
  "lat": -2.25,
  "role": "Geophysicist",
  "types": [
   "SBP"
  ],
  "equip": [
   "DGPS Hemisphere V200s",
   "SBP SyQwest StrataBox"
  ],
  "soft": [
   "Hypack",
   "ReflexW"
  ],
  "scope": "I acquired and processed sub-bottom profiler data to map shallow sediment layers at Tanjung Carat.",
  "skills": [
   "geo"
  ],
  "month": 8,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "duriangkang",
  "period": "Jul 2022",
  "year": 2022,
  "title": "SBP and Side Scan Sonar Survey at Duriangkang Dam",
  "short": "Duriangkang",
  "client": "PT Geomarindex for Adaro",
  "loc": "Duriangkang Dam, Batam",
  "lon": 104.08,
  "lat": 1.05,
  "role": "Geophysicist",
  "types": [
   "SBP",
   "SSS",
   "Reservoir"
  ],
  "equip": [
   "GPS Trimble 5800",
   "SBP SyQwest StrataBox",
   "SSS Starfish"
  ],
  "soft": [
   "Hypack",
   "ReflexW",
   "AutoCAD"
  ],
  "scope": "My first marine geophysical project: sub-bottom and side scan sonar survey of the Duriangkang Dam reservoir.",
  "skills": [
   "geo"
  ],
  "month": 7,
  "resp": [
   "Data acquisition",
   "Data processing",
   "QC and validation",
   "Deliverables"
  ]
 },
 {
  "id": "savu",
  "period": "Oct – Nov 2021",
  "year": 2021,
  "title": "Marine Heatwave and Water Quality Survey, Savu Sea",
  "short": "Savu Sea",
  "client": "PPMI 2021, Department of Oceanography ITB",
  "loc": "Savu Sea, East Nusa Tenggara",
  "lon": 122.4,
  "lat": -9.2,
  "role": "Field Oceanographer / Sea Water Quality Surveyor",
  "types": [
   "Field oceanography",
   "Water quality"
  ],
  "equip": [
   "CTD",
   "Current meter",
   "Water sampler",
   "Water quality meter",
   "AWS"
  ],
  "soft": [],
  "scope": "I measured conductivity, temperature, salinity, TSS and other water quality parameters in the Savu Sea, then validated the data and wrote up the findings.",
  "skills": [
   "env"
  ],
  "month": 10,
  "resp": [
   "Field sampling",
   "Instrument operation",
   "Data validation",
   "Reporting"
  ]
 },
 {
  "id": "mangrove",
  "period": "Sep 2021",
  "year": 2021,
  "title": "Counseling and Mangrove Planting, Pangandaran",
  "short": "Pangandaran",
  "client": "Department of Oceanography ITB for PIAMARI Pangandaran",
  "loc": "Pangandaran, West Java",
  "lon": 108.65,
  "lat": -7.7,
  "role": "Counselor and Mangrove Planter",
  "types": [
   "Mangrove",
   "Coastal ecosystem",
   "Community"
  ],
  "equip": [],
  "soft": [],
  "scope": "I took part in counseling the local community and planting mangroves around the PIAMARI Pangandaran area, a coastal ecosystem programme run by the Department of Oceanography, ITB.",
  "skills": [
   "env"
  ],
  "month": 9,
  "resp": [
   "Community counseling",
   "Mangrove planting",
   "Coastal fieldwork"
  ]
 }
];

// Proyek yang punya peta zoom khusus di folder assets (zoom_<ID>.png).
window.ZOOM_MAPS = ["jipee", "pushidros", "natura26", "scm", "cirata", "lais", "ifishbintan", "malili25", "petrosol", "busang", "malili24", "benoa", "rokan", "bangka", "cilacap", "tanahkuning", "bebatu", "tanjungcarat", "duriangkang", "savu", "mangrove"];

// Daftar peralatan dan software di bagian Equipment and software.
window.TOOLS = [
 [
  "Field systems",
  [
   [
    "Multibeam",
    [
     "Teledyne SeaBat T20",
     "Winghead i7",
     "Hydrotech MS400U"
    ]
   ],
   [
    "Singlebeam",
    [
     "Teledyne Echotrac E20",
     "Odom Hydrotrac II",
     "Garmin 585"
    ]
   ],
   [
    "Sub-bottom profiler",
    [
     "Innomar SES-2000 Compact",
     "SIG Boomer 2000",
     "SyQwest StrataBox"
    ]
   ],
   [
    "Side scan sonar",
    [
     "EdgeTech 4125",
     "Starfish"
    ]
   ],
   [
    "Magnetometer",
    [
     "Geometrics G-882"
    ]
   ],
   [
    "Positioning",
    [
     "DGPS Hemisphere V200 / V200s",
     "GPS RTK Trimble",
     "Trimble 5800"
    ]
   ],
   [
    "Oceanographic",
    [
     "CTD",
     "Current meter",
     "Water quality meter",
     "Water sampler",
     "AWS"
    ]
   ]
  ]
 ],
 [
  "Software",
  [
   [
    "Acquisition",
    [
     "EIVA",
     "Hydronavi",
     "PDS2000",
     "Hypack",
     "HydroPro",
     "SESWIN",
     "EdgeTech Discover",
     "MagPro"
    ]
   ],
   [
    "Processing",
    [
     "SonarWiz",
     "ReflexW",
     "Oasis montaj",
     "Prism2"
    ]
   ],
   [
    "Modelling",
    [
     "MIKE Zero",
     "MIKE 21"
    ]
   ],
   [
    "GIS and charting",
    [
     "QGIS",
     "ArcGIS",
     "Global Mapper",
     "Surfer",
     "AutoCAD"
    ]
   ]
  ]
 ]
];
