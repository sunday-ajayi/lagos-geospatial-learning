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
