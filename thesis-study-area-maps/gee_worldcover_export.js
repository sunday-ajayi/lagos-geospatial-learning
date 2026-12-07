// Same rectangle as for the DEM, so all rasters cover the same area
var region = ee.Geometry.Rectangle([2.6, 6.3, 4.45, 6.8]);

// ESA WorldCover v200 = the 2021 map at 10 m. The band is called 'Map'.
var wc = ee.ImageCollection('ESA/WorldCover/v200').first().select('Map').clip(region);

Map.centerObject(region, 10);
Map.addLayer(wc, {}, 'WorldCover 2021');   // uses the dataset's built-in class colours

Export.image.toDrive({
  image: wc,
  description: 'lagos_worldcover_2021',
  folder: 'thesis_maps',
  region: region,
  scale: 10,
  crs: 'EPSG:32631',
  maxPixels: 1e10
});