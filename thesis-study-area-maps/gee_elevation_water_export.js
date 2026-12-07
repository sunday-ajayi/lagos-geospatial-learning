// ---------- Study region ----------
// A rectangle (west, south, east, north) around Lagos State, with a margin.
// We clip exactly to the LGAs later in QGIS.
var region = ee.Geometry.Rectangle([2.6, 6.3, 4.45, 6.8]);
Map.centerObject(region, 9);

// ---------- 1. Copernicus GLO-30 (surface model) ----------
// Comes as many tiles in an ImageCollection; mosaic() joins them into one image.
var glo30 = ee.ImageCollection('COPERNICUS/DEM/GLO30')
  .filterBounds(region)
  .select('DEM')
  .mosaic()
  .clip(region);

// ---------- 2. FABDEM (bare earth: buildings and trees removed) ----------
var fabdem = ee.ImageCollection('projects/sat-io/open-datasets/FABDEM')
  .filterBounds(region)
  .mosaic()
  .clip(region);

// ---------- 3. ESA WorldCover water (class 80 = permanent water) ----------
var worldcover = ee.ImageCollection('ESA/WorldCover/v200').first();
var water = worldcover.eq(80).selfMask().clip(region);

// ---------- Look before exporting ----------
var elevVis = {min: 0, max: 40, palette: ['#08306b', '#4292c6', '#c7e9c0', '#fee391', '#d95f0e']};
Map.addLayer(glo30, elevVis, 'GLO-30 (surface)');
Map.addLayer(fabdem, elevVis, 'FABDEM (bare earth)');
Map.addLayer(water, {palette: ['#2b8cbe']}, 'Water (WorldCover)');

// ---------- Export to Google Drive ----------
// Exporting in EPSG:32631 (UTM 31N), the same CRS as your QGIS project.
Export.image.toDrive({image: glo30, description: 'lagos_glo30_dem', folder: 'thesis_maps',
  region: region, scale: 30, crs: 'EPSG:32631', maxPixels: 1e10});
Export.image.toDrive({image: fabdem, description: 'lagos_fabdem', folder: 'thesis_maps',
  region: region, scale: 30, crs: 'EPSG:32631', maxPixels: 1e10});
Export.image.toDrive({image: water.toByte(), description: 'lagos_water_worldcover', folder: 'thesis_maps',
  region: region, scale: 10, crs: 'EPSG:32631', maxPixels: 1e10});