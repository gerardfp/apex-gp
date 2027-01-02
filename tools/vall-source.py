"""Rebuild the local WGS84 input from the public Catastro INSPIRE archive.
Run from the root with pyproj, Shapely 2.1+ and Node dependencies installed.
Source: Dirección General del Catastro, municipality 12126 (August 2026).
https://www.catastro.hacienda.gob.es/INSPIRE/Buildings/12/12126-LA%20VALL%20D%20UIXO/A.ES.SDGC.BU.12126.zip
Place the archive in streetview/La-Vall/mapa/edificios.zip.
Run tools/vall-buildings.py afterwards. No source imagery goes into the game.
"""
import json, math, subprocess, zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from pyproj import Transformer
from shapely import LineString,Polygon

root=Path("streetview/La-Vall/mapa")
project=Transformer.from_crs(25830,4326,always_xy=True)
a=math.atan2(35,171)
road=json.loads(subprocess.check_output(["node","tools/vall-sites.mjs"]))["road"]
axis=LineString([(2402+x*math.cos(a)-z*math.sin(a),1414+x*math.sin(a)+z*math.cos(a))
                 for x,z,_ in road])
features=[]
with zipfile.ZipFile(root/"edificios.zip") as archive:
    for _,e in ET.iterparse(archive.open("A.ES.SDGC.BU.12126.building.gml")):
        if not e.tag.endswith("}Building"):continue
        for patch in e.findall(".//{*}PolygonPatch"):
            rings=[]
            for line in patch.findall(".//{*}posList"):
                v=list(map(float,line.text.split()))
                rings.append([[round(x,8),round(y,8)] for x,y in
                              project.itransform(zip(v[::2],v[1::2]))])
            if not rings:continue
            local=[[(round((x+.265)*85600,2),round((39.834-y)*111040,2))
                    for x,y in ring] for ring in rings]
            d=axis.distance(Polygon(local[0],local[1:]))
            if d>180:continue
            props=dict(ref=e.findtext(".//{*}localId"),metros_al_eje=round(d,2))
            features.append(dict(type="Feature",properties=props,
                                 geometry=dict(type="Polygon",coordinates=rings)))
        e.clear()
(root/"edificios.geojson").write_text(json.dumps(
    dict(type="FeatureCollection",features=features),separators=(',',':')))
