import bpy as b,json,math
from mathutils import Matrix,Vector
import os
data=json.load(open('layout.json'))
b.ops.wm.read_factory_settings(use_empty=True)
scene=b.context.scene
geo=[];materials={};objs=[]
for p,i in data['meshes']:
 mesh=b.data.meshes.new('Geometry');mesh.from_pydata(list(zip(*[iter(p)]*3)),[],list(zip(*[iter(i)]*3)));mesh.update()
 for poly in mesh.polygons:poly.use_smooth=len(p)>100
 geo.append(mesh)
roots=['Niranjan • seated','Workshop','Summit • foreground']
for name,parent,mi,color,pos,rot,scale in data['objects']:
 if parent==-1:
  name=roots.pop(0);col=b.data.collections.new(name);scene.collection.children.link(col)
 mesh=geo[mi] if mi>=0 else None
 ob=b.data.objects.new(name,mesh);col.objects.link(ob);objs.append(ob)
 if parent==-1:
  ob.matrix_world=Matrix.Rotation(math.pi/2,4,'X')@Matrix.Translation(pos)@__import__('mathutils').Quaternion((rot[3],*rot[:3])).to_matrix().to_4x4()@Matrix.Diagonal([*scale,1])
  if name.startswith('Summit'):ob.location.x=10
 else:
  ob.parent=objs[parent];ob.location=pos;ob.rotation_mode='QUATERNION';ob.rotation_quaternion=(rot[3],*rot[:3]);ob.scale=scale
 if mi<0:ob.empty_display_size=.05;continue
 if color not in materials:
  mat=b.data.materials.new('#'+color);mat.diffuse_color=[(v/255)**2.2 for v in bytes.fromhex(color)]+[1];materials[color]=mat
 if not mesh.materials:mesh.materials.append(materials[color])
 ob.material_slots[0].link='OBJECT';ob.material_slots[0].material=materials[color]
 if name=='Window':
  mat=b.data.materials.new('City lights');mat.use_nodes=True
  tx=mat.node_tree.nodes.new('ShaderNodeTexImage');tx.image=b.data.images.load(os.path.abspath('assets/sky1.png'));tx.image.pack()
  mat.node_tree.links.new(tx.outputs[0],mat.node_tree.nodes.get('Principled BSDF').inputs[0]);ob.material_slots[0].material=mat
  uv=mesh.uv_layers.new()
  for loop in mesh.loops:uv.data[loop.index].uv=[(0,1),(1,1),(0,0),(1,0)][loop.vertex_index]
for loc,pow,col in [((4,-3,6),660,(1,.72,.51)),((-2,-1,3.1),110,(1,.49,.14)),((-3,2,4),180,(.33,.5,1))]:
 b.ops.object.light_add(type='POINT',location=loc);lamp=b.context.object;lamp.data.energy=pow;lamp.data.color=col;lamp.data.shadow_soft_size=1
b.ops.object.camera_add(location=(4,-10,4.1));cam=b.context.object;cam.rotation_euler=(Vector((0,0,1))-cam.location).to_track_quat('-Z','Y').to_euler();scene.camera=cam;cam.data.lens=38
for area in b.context.screen.areas:
 if area.type=='VIEW_3D':
  area.spaces.active.region_3d.view_perspective='CAMERA';area.spaces.active.overlay.show_overlays=False;area.spaces.active.shading.color_type='MATERIAL'
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('dist/Studio.blend'),compress=True)
