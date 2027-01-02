"""Run from project root with Shapely 2.1+ and the local Catastro files.
The local GeoJSON is WGS84, transformed from EPSG:25830 building.gml.
Only simplified geometry and storey counts go into the game.
"""
import json, math, subprocess, zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from shapely import Polygon, Point, LineString, STRtree, union_all, get_parts, orient_polygons


root = Path('streetview/La-Vall/mapa')
data = json.loads(subprocess.check_output(['node', 'tools/vall-sites.mjs']))
road = data['road']
points = [Point(x,z) for x,z,_ in road]
tree = STRtree(points)
def nearest(p):
    i = int(tree.nearest(p))
    return i, p.distance(points[i])

# Reserve the full game road, wider than many of the original streets.
reserve = []
def strip(start, end, left, right):
    edges = [[], []]
    for i in range(start, end + 1):
        x,z,r = road[i]
        a,b = points[i-1], points[(i+1)%len(points)]
        angle = math.atan2(b.y-a.y, b.x-a.x)
        for edge,side,offset in zip(edges, [-1,1], [left,right]):
            l = side * max(offset,r)
            edge.append((x-l*math.sin(angle),z+l*math.cos(angle)))
    reserve.append(Polygon(edges[0]+edges[1][::-1]).buffer(.18).simplify(.12))
strip(0,len(road)-1,0,0)
for span in [(0,418,25,14),(5140,len(road)-1,25,14),(450,675,22,55),
             (680,840,22,24),(1018,1120,25,15),(1320,1480,13,38),
             (2040,2527,16,16),(2200,2260,16,22),(2670,3190,14,17),
             (3275,3395,17,15),(3480,3768,17,15),(3780,3905,24,24),
             (3900,4665,16,16),(4670,4890,32,40),(4890,5047,27,27),(5047,5150,19,19)]:
    strip(*span)

for x,z,yaw,w,length,major in data['streets']:
    c,s = math.cos(yaw),math.sin(yaw)
    line=LineString([(x+c*u,z-s*u) for u in (-26 if major else 0,length+9)])
    reserve.append(line.buffer(w+(2.2 if major else 1.65),cap_style='flat'))
for x,z,w,t,yaw in data['lots']:
    c,s=math.cos(yaw),math.sin(yaw)
    reserve.append(Polygon([(x+c*a*w+s*b*t,z-s*a*w+c*b*t)
                             for a,b in [(-.5,-.5),(-.5,.5),(.5,.5),(.5,-.5)]]).buffer(.4))
# Allow for the end panels where road widths change at intersections.
for i in range(len(road)):
    if abs(road[i][2]-road[i-1][2])>1:
        j=max([i-1,i],key=lambda k:road[k][2])
        reserve.append(points[j].buffer(road[j][2]+.35))
mask=union_all(reserve)

parts={}
with zipfile.ZipFile(root/'edificios.zip') as archive:
    for _,e in ET.iterparse(archive.open('A.ES.SDGC.BU.12126.buildingpart.gml')):
        if not e.tag.endswith('}BuildingPart'): continue
        ref=e.get('{http://www.opengis.net/gml/3.2}id').split('.')[-1].split('_')[0]
        parts[ref]=max(parts.get(ref,0),int(e.findtext('.//{*}numberOfFloorsAboveGround') or 0))
        e.clear()

# Same rotation and origin as vallPoint, metres in the XZ plane.
ang=math.atan2(35,171)
c,s=math.cos(ang),math.sin(ang)
def local(lon,lat):
    u,v=(lon+.265)*85600-2402,(39.834-lat)*111040-1414
    return (u*c+v*s,v*c-u*s)
out=[]
for f in json.loads((root/'edificios.geojson').read_text())['features']:
    props=f['properties']
    floors=min(parts.get(props['ref'],2),9)
    distance=props['metros_al_eje']
    if not floors or distance>100 or (distance>62 and floors<4):continue
    footprint=Polygon([local(*p) for p in f['geometry']['coordinates'][0]]).buffer(0)
    if footprint.area<18:continue
    if mask.intersects(footprint):footprint=footprint.difference(mask)
    for g in get_parts(footprint):
        if g.area<19 or g.area/g.length<.88: continue
        d,dist=nearest(g.centroid)
        if dist>110 or (dist>65 and floors<4):continue
        # The hand-modelled corners keep their own front elevations.
        if (2040<d<2530 or 5047<d<5150) and dist<23:continue
        if d<703 and d>450 and dist<60:continue
        tol=.36 if dist<28 else 1.35
        p=orient_polygons(g.simplify(tol))
        if p.intersection(mask).area>.04:
            p=orient_polygons(g.simplify(.12))
        coords=list(p.exterior.coords)[:-1]
        if len(coords)<3:continue
        # Flags mark exposed, street-facing edges. Shared walls stay plain.
        flags=0
        for j,((x,z),(X,Z)) in enumerate(zip(coords,coords[1:]+coords[:1])):
            mid=Point((x+X)/2,(z+Z)/2)
            i,r=nearest(mid)
            w=math.hypot(X-x,Z-z)
            if w<2.2 or r>60 or j>=32:continue
            facing=((points[i].x-mid.x)*(Z-z)-(points[i].y-mid.y)*(X-x))/w
            if facing>r*.24 or (w>6 and facing>0): flags|=1<<j
        out.append([d,floors,flags,*[round(v*10) for xy in coords for v in xy]])
out.sort()
Path('vall-buildings.json').write_text('[\n'+',\n'.join(json.dumps(row,separators=(',',':')) for row in out)+'\n]\n')
print(len(out),'footprints',sum(row[2].bit_count() for row in out),'facades')
