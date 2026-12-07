# Lagos Metropolis: GIS Study-Area Maps for Flood Risk and Development Control

Four maps and supporting analysis prepared for my MSc research proposal (Urban and Regional Planning, University of Lagos) on integrating GIS-based flood risk assessment into development control in Lagos Metropolis.

**Tools:** QGIS 4.2, Google Earth Engine
**Study area:** the 16 LGAs of Lagos Metropolis (≈1,004 km²)

## Maps

### 1. Location of the study area
![Location map](Fig3_2_Location.png)

### 2. Elevation and drainage
![Elevation and drainage](Fig3_3_Elevation.png)

### 3. Land use and land cover (2021)
![Land cover](Fig3_4_LandCover.png)

### 4. Low-lying areas and officially named flood-prone locations
![Flood-prone areas](Fig3_5_FloodProne.png)

## Key findings

- **Elevation:** mean ground elevation is about 10 m, but the distribution is strongly skewed: about **61% of the metropolis lies below 5 m** and 73% below 10 m. Eight of the 16 LGAs have a mean elevation below 5 m, all on the lagoon or coast.
- **Bare-earth vs surface model:** the Copernicus GLO-30 surface model is on average 1.6 m higher than the FABDEM bare-earth model across the metropolis, because of buildings and vegetation, so FABDEM was used.
- **Drainage:** about 554 km of waterways are mapped in OpenStreetMap: 55% natural rivers and streams, 45% engineered canals and drains.
- **Land cover:** built-up land covers about **60%** of the metropolis; herbaceous wetland and mangroves only about 7%. Amuwo-Odofin, Ojo and Kosofe retain the largest remaining wetlands.
- **Flood-prone locations:** of 8 locations named in Lagos State flood advisories (2023, 2026), **6 lie below 5 m**. The other two are on inland watercourses, showing that elevation alone does not capture riverine flood risk.

## Methods

| Step | Tool | Method |
|---|---|---|
| Boundaries | QGIS | OCHA COD-AB admin boundaries, filtered by P-code to 16 LGAs; reprojected to WGS 84 / UTM 31N (EPSG:32631) |
| Elevation | Earth Engine → QGIS | FABDEM and GLO-30 exported at 30 m; clipped with NoData set; raster calculator; zonal statistics per LGA |
| Waterways | QGIS (QuickOSM) | OpenStreetMap `waterway=*`, clipped; lengths by type |
| Land cover | Earth Engine → QGIS | ESA WorldCover 2021 (10 m); zonal histogram per LGA |
| Flood locations | QGIS | Points placed from official advisories; elevation sampled; spatial join to LGAs |

## Data sources

- Administrative boundaries: OCHA Nigeria COD-AB (HDX); Natural Earth
- Elevation: FABDEM (Hawker et al., 2022); Copernicus GLO-30
- Land cover: ESA WorldCover 10 m 2021 v200 (Zanaga et al., 2022)
- Waterways: © OpenStreetMap contributors
- Flood-prone locations: Lagos State Ministry of the Environment and Water Resources advisories, as reported in the press (2023, 2026)

Large rasters are not included. Run the Earth Engine scripts in this folder to regenerate them. FABDEM is licensed CC BY-NC-SA 4.0 (non-commercial use).

## Files

- `thesis_maps.qgz`: QGIS project (relative paths)
- `*.gpkg`: study-area LGAs, waterways and flood-prone locations
- `lga_elevation.csv`: elevation statistics per LGA
- `gee_*.js`: Earth Engine export scripts

## Author

Tpl. Ajayi Sunday Olusoji, MNITP, RTP. Managing Director, UrbanInsights Integrated Service Limited, Lagos
