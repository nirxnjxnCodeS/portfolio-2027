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
mesh('Portrait',[(-.485,.052,.086,.084),(-.47,.164,.212,.067),(-.421,.273,.288,.041),(-.35,.359,.351,.006),(-.272,.424,.396,-.008),(-.21,.454,.412,-.007),(-.14,.479,.424,-.007),(-.109,.482,.429,-.008),(-.063,.488,.442,-.01),(.028,.492,.451,-.013),(.134,.49,.46,-.017),(.27,.48,.444,-.02),(.45,.39,.383,-.022),(.54,.213,.25,-.043),(.576,.04,.07,-.062)],face,80)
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
 f=row;y=.696-.665*f+.274*max(0,cos(a))**2*f-.16*max(0,-cos(a))*f
 rad=math.sqrt(1-(1-f)**3)*(.965+.028*sin(7*a+f))
 return rad*.564*sin(a),y,rad*.56*cos(a)-.055
mesh('Base',[0,.07,.14,.26,.44,.66,.84,1,1.16],cap,48,1)
# Staggered ringlets follow the crown, with an open part above the right brow.
for tier,count in enumerate([23,18,13,7]):
 for i in range(count):
  a=2*pi*(i+.38*tier)/count+random.uniform(-.07,.07)
  u,v=sin(a),cos(a)
  front=max(v,0)**3
  y=[.082,.326,.518,.614][tier]+[.25,.106,.02,0][tier]*front-[.164,.053,0,0][tier]*max(-v,0)+.035*sin(a*4+1.5*tier)+random.uniform(-.023,.023)
  r=[.524,.529,.423,.233][tier]
  if tier==0 and v>.75:y+=.049*sin(a*5)-.036
  width=random.uniform(.088,.136);turn=random.choice([-1,1])
  def curl(t,offset=0):
   bend=turn*t*1.92*pi+.29*i
   radial=r-.155*(1-t)**3+.061*sin(t*pi)+offset
   side=width*cos(bend)+.082*(t-.5)
   return (radial*u+side*v,y+.082*sin(bend)*turn+.104*(1-t)-.04*t,radial*v-side*u-.039)
  pts=[j/10 for j in range(11)]
  tube('Locks'+str(i%3),[curl(t) for t in pts],[.62,.92,1,1.04,1,.94,.87,.76,.54,.32,.04],random.uniform(.066,.092),3)
  if i%2==0:tube('Silk',[curl(t,.074*(1-t*t)) for t in pts],[.1,.4,.9,1,.9,.7,.6,.4,.2,.1,.01],.005,3)
for k in (-1,1):
 tube('Wave',[(.09*k,.61,.37),(.016*k,.49,.537),(.091*k,.31,.584),(.193*k,.255,.535),(.246*k,.322,.487),(.206*k,.367,.483)],[.92,1.25,1,.8,.52,.05],.083)
def pant(row,a):
 y,w=row;r=w*(1+.04*sin(a*7+y*2)+.038*sin(3*a-y*18))
 return r*sin(a),y+.036*sin(a*2+y*8),r*cos(a)
mesh('Trousers',[(-.73,.122),(-.702,.16),(-.66,.169),(-.632,.203),(-.58,.216),(-.548,.16),(-.486,.229),(-.412,.165),(-.306,.201),(-.17,.176),(-.067,.189),(.022,.181),(.122,.096)],pant,28,2)
mesh('Thigh',[(-.79,.07),(-.746,.16),(-.68,.177),(-.61,.206),(-.526,.178),(-.32,.198),(-.14,.207),(.02,.193),(.102,.062)],pant,28,2)
colors={'Portrait':'c57848','Smile':'471d17','Lip':'a6533b','Silk':'593428','Brow':'281510','Nostril':'481f16','Thigh':'403439','Trousers':'403439','Locks1':'301e19','Wave':'30201c','Locks2':'22161a'}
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
