# Lagos Geospatial Learning – Sunday Ajayi

Registered town planner (TOPREC, NITP) and founder of UrbanInsights, building geospatial data science and AI skills for flood risk and development control in Lagos.

## Progress
| Week | Topic | Notebook |
|---|---|---|
| 1 | LUPAR toolkit v0.1 – land use, plot coverage, FAR, setbacks, flood screening, coordinate conversion | [week01](week01_lupar_toolkit.ipynb) |

## Week 1 highlights
- Python functions for LUPAR calculations (land-use shares, plot coverage, FAR, setback checks).
- Coordinate conversion between WGS84, UTM Zone 31N and Minna / Nigeria West Belt.
- Validated distances: UTM, geodesic and Google Earth agree within 0.1%.
- Found a ~148 m datum shift between Minna and WGS84 coordinates at Alapere, Kosofe: survey plans must be converted before overlay with GPS or satellite data.

## Limitations
Example planning limits only; GPS accuracy ± a few metres; Minna→WGS84 conversion accurate to a few metres.

Contact: soajayi@urbaninsightltd.com · urbaninsightltd.com

| 2 | Lagos Lagoon NDVI & NDWI from Sentinel-2 – water ≈17,500 ha, threshold sensitivity | [week02](week02/week02_lagoon_ndvi_ndwi.ipynb) |

## Week 2 highlights
- Loaded Sentinel-2 imagery (UTM 31N, 20 m) with rasterio and computed NDVI and NDWI with NumPy.
- About 17,500 ha of open water (42%) and 4,100 ha of dense vegetation in a 41,700 ha study area around Lagos Lagoon.
- Verified by hand calculation; water extent robust to threshold choice (±2%), vegetation not (more than twofold).

![Lagos Lagoon NDVI and NDWI](week02_lagoon_maps.png)

## Copyright
© 2026 Ajayi Sunday Olusoji / UrbanInsights Integrated Service Limited. All rights reserved.
This repository is shared to show my learning and work. You may view it, but please do not
copy, republish or use the code, maps or text without written permission.
Contact: info@urbaninsightltd.com
Satellite data: contains modified Copernicus Sentinel-2 data (2024–2025).
