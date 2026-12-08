var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_gadm41_IND_0_1 = new ol.format.GeoJSON();
var features_gadm41_IND_0_1 = format_gadm41_IND_0_1.readFeatures(json_gadm41_IND_0_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gadm41_IND_0_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gadm41_IND_0_1.addFeatures(features_gadm41_IND_0_1);
var lyr_gadm41_IND_0_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gadm41_IND_0_1, 
                style: style_gadm41_IND_0_1,
                popuplayertitle: 'gadm41_IND_0',
                interactive: false,
                title: '<img src="styles/legend/gadm41_IND_0_1.png" /> gadm41_IND_0'
            });
var format_gadm41_IND_1_2 = new ol.format.GeoJSON();
var features_gadm41_IND_1_2 = format_gadm41_IND_1_2.readFeatures(json_gadm41_IND_1_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gadm41_IND_1_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gadm41_IND_1_2.addFeatures(features_gadm41_IND_1_2);
var lyr_gadm41_IND_1_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gadm41_IND_1_2, 
                style: style_gadm41_IND_1_2,
                popuplayertitle: 'gadm41_IND_1',
                interactive: false,
                title: '<img src="styles/legend/gadm41_IND_1_2.png" /> gadm41_IND_1'
            });
var format_gadm41_IND_2_3 = new ol.format.GeoJSON();
var features_gadm41_IND_2_3 = format_gadm41_IND_2_3.readFeatures(json_gadm41_IND_2_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gadm41_IND_2_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gadm41_IND_2_3.addFeatures(features_gadm41_IND_2_3);
var lyr_gadm41_IND_2_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gadm41_IND_2_3, 
                style: style_gadm41_IND_2_3,
                popuplayertitle: 'gadm41_IND_2',
                interactive: false,
                title: '<img src="styles/legend/gadm41_IND_2_3.png" /> gadm41_IND_2'
            });
var format_RAJASTHAN_4 = new ol.format.GeoJSON();
var features_RAJASTHAN_4 = format_RAJASTHAN_4.readFeatures(json_RAJASTHAN_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RAJASTHAN_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RAJASTHAN_4.addFeatures(features_RAJASTHAN_4);
var lyr_RAJASTHAN_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RAJASTHAN_4, 
                style: style_RAJASTHAN_4,
                popuplayertitle: 'RAJASTHAN',
                interactive: false,
                title: '<img src="styles/legend/RAJASTHAN_4.png" /> RAJASTHAN'
            });
var format_SUB_VILLAGE_SMR2026_5 = new ol.format.GeoJSON();
var features_SUB_VILLAGE_SMR2026_5 = format_SUB_VILLAGE_SMR2026_5.readFeatures(json_SUB_VILLAGE_SMR2026_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SUB_VILLAGE_SMR2026_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SUB_VILLAGE_SMR2026_5.addFeatures(features_SUB_VILLAGE_SMR2026_5);
var lyr_SUB_VILLAGE_SMR2026_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SUB_VILLAGE_SMR2026_5, 
                style: style_SUB_VILLAGE_SMR2026_5,
                popuplayertitle: 'SUB_VILLAGE_SMR2026',
                interactive: true,
                title: '<img src="styles/legend/SUB_VILLAGE_SMR2026_5.png" /> SUB_VILLAGE_SMR2026'
            });
var group_geojasonfile = new ol.layer.Group({
                                layers: [lyr_gadm41_IND_0_1,lyr_gadm41_IND_1_2,lyr_gadm41_IND_2_3,lyr_RAJASTHAN_4,lyr_SUB_VILLAGE_SMR2026_5,],
                                fold: 'open',
                                title: 'geojasonfile'});

lyr_GoogleHybrid_0.setVisible(true);lyr_gadm41_IND_0_1.setVisible(true);lyr_gadm41_IND_1_2.setVisible(true);lyr_gadm41_IND_2_3.setVisible(true);lyr_RAJASTHAN_4.setVisible(true);lyr_SUB_VILLAGE_SMR2026_5.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,group_geojasonfile];
lyr_gadm41_IND_0_1.set('fieldAliases', {'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', });
lyr_gadm41_IND_1_2.set('fieldAliases', {'GID_1': 'GID_1', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'NAME_1': 'NAME_1', 'VARNAME_1': 'VARNAME_1', 'NL_NAME_1': 'NL_NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'CC_1': 'CC_1', 'HASC_1': 'HASC_1', 'ISO_1': 'ISO_1', });
lyr_gadm41_IND_2_3.set('fieldAliases', {'GID_2': 'GID_2', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'NAME_2': 'NAME_2', 'VARNAME_2': 'VARNAME_2', 'NL_NAME_2': 'NL_NAME_2', 'TYPE_2': 'TYPE_2', 'ENGTYPE_2': 'ENGTYPE_2', 'CC_2': 'CC_2', 'HASC_2': 'HASC_2', });
lyr_RAJASTHAN_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'STATE_UT': 'STATE_UT', 'STATE_LGD': 'STATE_LGD', 'District': 'District', 'Dist_LGD': 'Dist_LGD', 'Sub_dist': 'Sub_dist', 'Subdis_LGD': 'Subdis_LGD', 'Subdis_Typ': 'Subdis_Typ', 'Vill_name': 'Vill_name', 'Vill_Cat': 'Vill_Cat', 'Vill_LGD': 'Vill_LGD', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_SUB_VILLAGE_SMR2026_5.set('fieldAliases', {'id': 'id', 'SUBVILLAGE': 'SUBVILLAGE', });
lyr_gadm41_IND_0_1.set('fieldImages', {'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', });
lyr_gadm41_IND_1_2.set('fieldImages', {'GID_1': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'NAME_1': 'TextEdit', 'VARNAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'TYPE_1': 'TextEdit', 'ENGTYPE_1': 'TextEdit', 'CC_1': 'TextEdit', 'HASC_1': 'TextEdit', 'ISO_1': 'TextEdit', });
lyr_gadm41_IND_2_3.set('fieldImages', {'GID_2': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'NAME_2': 'TextEdit', 'VARNAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'TYPE_2': 'TextEdit', 'ENGTYPE_2': 'TextEdit', 'CC_2': 'TextEdit', 'HASC_2': 'TextEdit', });
lyr_RAJASTHAN_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'STATE_UT': 'TextEdit', 'STATE_LGD': 'TextEdit', 'District': 'TextEdit', 'Dist_LGD': 'TextEdit', 'Sub_dist': 'TextEdit', 'Subdis_LGD': 'TextEdit', 'Subdis_Typ': 'TextEdit', 'Vill_name': 'TextEdit', 'Vill_Cat': 'TextEdit', 'Vill_LGD': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_SUB_VILLAGE_SMR2026_5.set('fieldImages', {'id': 'TextEdit', 'SUBVILLAGE': 'TextEdit', });
lyr_gadm41_IND_0_1.set('fieldLabels', {'GID_0': 'no label', 'COUNTRY': 'no label', });
lyr_gadm41_IND_1_2.set('fieldLabels', {'GID_1': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'NAME_1': 'no label', 'VARNAME_1': 'no label', 'NL_NAME_1': 'no label', 'TYPE_1': 'no label', 'ENGTYPE_1': 'no label', 'CC_1': 'no label', 'HASC_1': 'no label', 'ISO_1': 'no label', });
lyr_gadm41_IND_2_3.set('fieldLabels', {'GID_2': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'NAME_2': 'no label', 'VARNAME_2': 'no label', 'NL_NAME_2': 'no label', 'TYPE_2': 'no label', 'ENGTYPE_2': 'no label', 'CC_2': 'no label', 'HASC_2': 'no label', });
lyr_RAJASTHAN_4.set('fieldLabels', {'OBJECTID': 'no label', 'STATE_UT': 'no label', 'STATE_LGD': 'no label', 'District': 'no label', 'Dist_LGD': 'no label', 'Sub_dist': 'no label', 'Subdis_LGD': 'no label', 'Subdis_Typ': 'no label', 'Vill_name': 'no label', 'Vill_Cat': 'no label', 'Vill_LGD': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_SUB_VILLAGE_SMR2026_5.set('fieldLabels', {'id': 'no label', 'SUBVILLAGE': 'inline label - always visible', });
lyr_SUB_VILLAGE_SMR2026_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});