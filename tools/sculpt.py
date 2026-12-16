import bpy as b, math, random, json, base64,array
from math import cos,sin,pi,exp
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
random.seed(41)
def xyz(x,y,z):return (x,-z,y)
def mesh(name,rows,fn,n=56,levels=2):
 verts=[];faces=[]
 for i,row in enumerate(rows):
  for j in range(n):
   verts.append(xyz(*fn(row,2*pi*j/n)))
   if i:
    p=(i-1)*n+j;q=(i-1)*n+(j+1)%n
    faces.append([p,q,q+n,p+n])
 faces+=[list(reversed(range(n))),list(range(len(verts)-n,len(verts)))]
 data=b.data.meshes.new(name);data.from_pydata(verts,[],faces);data.update()
 o=b.data.objects.new(name,data);b.context.collection.objects.link(o)
 if levels:
  mod=o.modifiers.new('Polish','SUBSURF');mod.levels=levels
 return o
def face(row,a):
 y,w,d,z=row;x=w*sin(a);r=abs(x)
 def hill(u,v,rx,ry):return exp(-((r-u)/rx)**2-((y-v)/ry)**2)
 front=.033*hill(.247,-.15,.136,.119)-.036*hill(.19,.009,.116,.087)+.046*hill(.014,-.056,.046,.152)+.084*hill(.008,-.127,.064,.052)+.028*hill(.064,-.14,.026,.035)+.022*hill(.02,-.245,.137,.061)+.018*hill(.03,-.37,.132,.056)
 return x,y,z+d*cos(a)+max(0,cos(a))**4*front
mesh('Portrait',[(-.51,.052,.086,.084),(-.49,.164,.212,.067),(-.443,.261,.288,.041),(-.35,.359,.351,.006),(-.272,.424,.396,-.008),(-.21,.454,.412,-.007),(-.14,.479,.424,-.007),(-.109,.482,.429,-.008),(-.063,.488,.442,-.01),(.028,.492,.451,-.013),(.134,.49,.46,-.017),(.27,.48,.444,-.02),(.45,.39,.383,-.022),(.54,.213,.25,-.043),(.576,.04,.07,-.062)],face,80)
def tube(name,points,radii,depth=.02,steps=4):
 cu=b.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.bevel_depth=depth;cu.bevel_resolution=2;cu.resolution_u=steps;cu.use_fill_caps=True
 path=cu.splines.new('BEZIER');path.bezier_points.add(len(points)-1)
 for p,v,r in zip(path.bezier_points,points,radii):
  p.co=xyz(*v);p.radius=r;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
 ob=b.data.objects.new(name,cu);b.context.collection.objects.link(ob)
for k in (-1,1):
 tube('Brow',[(k*x,y,z) for x,y,z in [(.075,.129,.452),(.156,.166,.436),(.251,.167,.401),(.35,.121,.314)]],[.46,1.12,.89,.09],.029)
 tube('Lash',[(k*x,y,z) for x,y,z in [(.088,-.033,.447),(.139,.035,.466),(.229,.052,.451),(.29,.012,.413),(.315,.014,.39)]],[.12,.64,1,.56,.05],.012)
 tube('Nostril',[(k*.033,-.153,.493),(k*.054,-.155,.487),(k*.072,-.149,.462)],[.08,.82,.09],.009)
tube('Smile',[(-.155,-.232,.39),(-.069,-.256,.412),(.033,-.259,.419),(.114,-.232,.407),(.17,-.197,.387)],[.25,.79,1,.72,.12],.013)
tube('Lip',[(-.098,-.271,.402),(-.008,-.286,.413),(.089,-.258,.4)],[.04,1,.08],.015)
def cap(row,a):
 f=row;y=.696-.77*f+.32*max(0,cos(a))**4*f-.16*max(0,-cos(a))*f
 rad=math.sqrt(1-(1-f)**3)*(.965+.028*sin(7*a+f))
 return rad*.564*sin(a),y,rad*.56*cos(a)-.055
mesh('Base',[0,.07,.14,.26,.44,.66,.84,1,1.16],cap,48,1)
for k in [-1,1]:
 for j in range(18):
  a=.106+j*.174;u=sin(a);v=cos(a);y=.286-.16*u-.29*max(0,-v)+random.uniform(-.102,.097)
  def curl(x,h,z):z=z*(1-.16*min(1,max(0,(h-.38)*3))+.05*sin(j*11.4));return (k*(x*v+z*u),h+.058*sin(j*4),z*v-x*u-.03)
  pts=[curl(-.23,.563,.156),curl(-.21,.687,.299),curl(.026,.614,.461),curl(.125,.465,.56),curl(.162,y+.072,.612),curl(.031,y,.57),curl(-.032,y+.079,.55)]
  if j<4:pts[2]=curl(-.056,.69,.472)
  tube('Locks'+str(j%3),pts,[.61,1,1.22,1.12,.83,.44,.034],random.uniform(.075,.118))
  for h in [-1,1]:
   tube('Silk',[(x+.02*k*h,b+.034,z+.064*v) for x,b,z in pts[1:]],[.2,.9,1,.86,.48,.02],.008)
 for i in range(3):
  t=i*.079
  tube('Wave',[(k*(.1+t),.654,.19),(k*(.015+t),.574,.478),(k*(.083+t),.376,.567),(k*(.216+t),.265+.09*sin(i*5),.544-t*.46),(k*(.33+t),.383,.454-t*.56),(k*(.28+t),.436,.431-t*.46)],[.7,1.1,1.15,.84,.5,.02],.074)
def pant(row,a):
 y,w=row;r=w*(1+.04*sin(a*7+y*2)+.038*sin(3*a-y*18))
 return r*sin(a),y+.036*sin(a*2+y*8),r*cos(a)
mesh('Trousers',[(-.73,.122),(-.702,.16),(-.66,.169),(-.632,.203),(-.58,.216),(-.548,.16),(-.486,.229),(-.412,.165),(-.306,.201),(-.17,.176),(-.067,.189),(.022,.181),(.122,.096)],pant,28,2)
mesh('Thigh',[(-.79,.07),(-.746,.16),(-.68,.177),(-.61,.206),(-.526,.178),(-.32,.198),(-.14,.207),(.02,.193),(.102,.062)],pant,28,2)
colors={'Portrait':'bb693d','Smile':'471d17','Lip':'a6533b','Silk':'42251e','Brow':'281510','Nostril':'481f16','Thigh':'37333a','Trousers':'37333a','Locks1':'301e19','Wave':'30201c','Locks2':'22161a'}
materials={};out={}
b.ops.object.select_all(action="SELECT");b.context.view_layer.objects.active=list(b.context.scene.objects)[0];b.ops.object.convert(target="MESH");dg=b.context.evaluated_depsgraph_get()
for o in list(b.context.scene.objects):
 name=o.name.split('.')[0]
 if name not in materials:
  mat=b.data.materials.new(name);h=bytes.fromhex(colors.get(name,'201418'));mat.diffuse_color=[(c/255)**2.2 for c in h]+[1];materials[name]=mat
 o.data.materials.append(materials[name]);g=o.data;g.calc_loop_triangles()
 pos,indices=out.setdefault(name,([],[]));offset=len(pos)//3
 for vert in g.vertices:
  x,y,z=vert.co;pos.extend(round(a*12000) for a in (x,z,-y))
 for tri in g.loop_triangles:indices.extend(offset+i for i in tri.vertices)
 for p in g.polygons:p.use_smooth=True
def pack(v,t):return base64.b64encode(array.array(t,v)).decode()
json.dump({n:[colors.get(n,'201418'),pack(p,'h'),pack(i,'H')] for n,(p,i) in out.items()},open('assets/sculpt.json','w'))
for o in b.context.scene.objects:
 if o.name.startswith("Thigh"):o.location.x=1.2
 if o.name.startswith("Trousers"):o.location.x=1.8
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=b.path.abspath('//Niranjan.blend') if b.data.filepath else __import__('os').path.abspath('dist/Niranjan.blend'))
