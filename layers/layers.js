var wms_layers = [];

var lyr_GlobalMultiResolutionTopographyGMRTSynthesis_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.gmrt.org/services/mapserver/wms_merc?",
                              attributions: ' ',
                              params: {
                                "LAYERS": "GMRT",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Global Multi-Resolution Topography (GMRT) Synthesis',
                            popuplayertitle: 'Global Multi-Resolution Topography (GMRT) Synthesis',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_GlobalMultiResolutionTopographyGMRTSynthesis_0, 0]);
var format_natural_volcano_1 = new ol.format.GeoJSON();
var features_natural_volcano_1 = format_natural_volcano_1.readFeatures(json_natural_volcano_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_natural_volcano_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_natural_volcano_1.addFeatures(features_natural_volcano_1);
cluster_natural_volcano_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_natural_volcano_1
});
var lyr_natural_volcano_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_natural_volcano_1, 
                style: style_natural_volcano_1,
                popuplayertitle: 'natural_volcano',
                interactive: true,
                title: '<img src="styles/legend/natural_volcano_1.png" /> natural_volcano'
            });
var format_paises_2 = new ol.format.GeoJSON();
var features_paises_2 = format_paises_2.readFeatures(json_paises_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_paises_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_paises_2.addFeatures(features_paises_2);
var lyr_paises_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_paises_2, 
                style: style_paises_2,
                popuplayertitle: 'paises',
                interactive: true,
                title: '<img src="styles/legend/paises_2.png" /> paises'
            });

lyr_GlobalMultiResolutionTopographyGMRTSynthesis_0.setVisible(true);lyr_natural_volcano_1.setVisible(true);lyr_paises_2.setVisible(true);
var layersList = [lyr_GlobalMultiResolutionTopographyGMRTSynthesis_0,lyr_natural_volcano_1,lyr_paises_2];
lyr_natural_volcano_1.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'natural': 'natural', 'volcano:type': 'volcano:type', 'volcano:status': 'volcano:status', 'name': 'name', 'ele': 'ele', });
lyr_paises_2.set('fieldAliases', {'fid': 'fid', 'iso_a2': 'iso_a2', 'NAME': 'NAME', 'FIPS_10_': 'FIPS_10_', 'ISO_A3': 'ISO_A3', 'WB_A2': 'WB_A2', 'WB_A3': 'WB_A3', });
lyr_natural_volcano_1.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'natural': 'TextEdit', 'volcano:type': 'TextEdit', 'volcano:status': 'TextEdit', 'name': 'TextEdit', 'ele': 'TextEdit', });
lyr_paises_2.set('fieldImages', {'fid': 'TextEdit', 'iso_a2': 'TextEdit', 'NAME': 'TextEdit', 'FIPS_10_': 'TextEdit', 'ISO_A3': 'TextEdit', 'WB_A2': 'TextEdit', 'WB_A3': 'TextEdit', });
lyr_natural_volcano_1.set('fieldLabels', {'fid': 'hidden field', 'full_id': 'hidden field', 'osm_id': 'no label', 'osm_type': 'hidden field', 'natural': 'hidden field', 'volcano:type': 'no label', 'volcano:status': 'no label', 'name': 'no label', 'ele': 'no label', });
lyr_paises_2.set('fieldLabels', {'fid': 'hidden field', 'iso_a2': 'hidden field', 'NAME': 'no label', 'FIPS_10_': 'hidden field', 'ISO_A3': 'hidden field', 'WB_A2': 'hidden field', 'WB_A3': 'hidden field', });
lyr_paises_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});