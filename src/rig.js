const world=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,130),stage3=group(world),actor=group(stage3),loft=group(stage3),ridge=group(stage3),day=group(stage3)
const V=T.Vector3,PI=Math.PI,clamp=T.MathUtils.clamp,ink=0x191a21,cream=0xffebc8,hide=0xc27646,hair=0x25171a,gun=0x373844,brass=0xd99a55
function joint(parent,name,x,y,z){let o=new T.Bone();o.name=name;o.position.set(x,y,z);parent.add(o);return o}
function line3(g,col,pts,rad=.01){let o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new V(...a))),16,rad,7),new T.MeshStandardMaterial({color:col}));g.add(o);return o}
function ring(g,col,x,y,z,radius,width){return m(g,col,x,y,z,1,1,1,new T.TorusGeometry(radius,width,8,42))}
function profile(g,col,rows,depth=1){let geo=new T.LatheGeometry(rows.map(([y,x])=>new T.Vector2(x,y)),48),o=m(g,col,0,0,0,1,1,depth,geo);return o}
function label(g,id){g.userData.id=id;return g}
label(actor,'Niranjan')
const hips=joint(actor,'Pelvis',0,0,0),spine=joint(hips,'Spine',0,.26,0),chest=joint(spine,'Chest',0,.42,0),neck=joint(chest,'Neck',0,.32,0),face=joint(neck,'Head',0,.448,0)
const bodyShape=profile(actor,cream,[[-.08,0],[-.06,.32],[0,.37],[.13,.365],[.22,.35],[.38,.365],[.55,.406],[.69,.43],[.77,.405],[.83,.33],[.91,.18],[.92,0]],.69)
let geo=bodyShape.geometry;geo.scale(1,1,.69);actor.remove(bodyShape)
const ids=[],weights=[]
for(let i=0;i<geo.attributes.position.count;i++){let y=geo.attributes.position.getY(i),a=clamp(y/.36,0,1),b=clamp((y-.36)/.43,0,1);ids.push(0,1,2,3);weights.push(1-a,a-b,b,0)}
geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
const torso=new T.SkinnedMesh(geo,bodyShape.material);actor.add(torso)
m(neck,hide,0,-.03,0,.156,.258,.16)
let outerwear=[],blink=[],brows=[],limbs=[],uniform=[torso],pupils=[]
for(let k of [-1,1]){
 m(face,hide,k*.46,-.08,0,.105,.135,.076)
 m(face,0x84381f,k*.497,-.09,.055,.043,.067,.022)
 let e=joint(face,'Eye'+k,k*.189,-.017,.397);e.rotation.y=k*.25;blink.push(e)
 m(e,0xffebd5,0,0,0,.115,.088,.058)
 let iris=group(e);pupils.push(iris);m(iris,0x301910,0,0,.036,.069,.078,.035)
 m(iris,0x100d12,0,.004,.051,.05,.063,.024);glow(m(iris,white,.022,.035,.076,.015,.016,.007))
 let brow=joint(face,'Brow'+k,k*.19,.139,.414);brows.push(brow)
 let lens=group(face,k*.191,-.03,.496);lens.rotation.y=k*.16
 let edge=ring(lens,0xd6bf9f,0,0,0,.165,.006);edge.scale.y=.78
 let glass=m(lens,0xb4defb,0,0,0,.165,.129,.008);glass.material.transparent=true;glass.material.opacity=.09
 line3(face,brass,[[.35*k,0,.47],[.48*k,.02,.25],[.49*k,.02,.02]],.009)
 let collar=uniform[uniform.push(m(chest,cream,k*.115,.168,.174,.093,.152,.039))-1];collar.rotation.z=k*.57
 if(k===1)for(let j=0;j<2;j++){
 let stud=m(chest,0xae7540,0,.03-j*.092,.297,.019,.019,.012)
}
let shoulder=joint(chest,'Shoulder'+k,k*.387,.012,0),elbow=joint(shoulder,'Elbow'+k,0,-.418,0),hand=joint(elbow,'Wrist'+k,0,-.39,0)
 uniform.push(m(shoulder,cream,0,-.094,0,.147,.235,.151))
 let upperArm=m(shoulder,hide,0,-.31,0,.11,.204,.108)
 outerwear.push(profile(shoulder,ink,[[-.51,.04],[-.46,.127],[-.408,.148],[-.37,.161],[-.333,.134],[-.295,.168],[-.17,.161],[-.02,.144],[.077,.05]]))
 outerwear.push(profile(elbow,ink,[[-.344,.09],[-.289,.114],[-.264,.143],[-.22,.121],[-.181,.151],[-.09,.15],[0,.156],[.077,.079]]))
 outerwear.push(line3(chest,0xc38957,[[k*.102,.221,.18],[k*.137,.114,.282],[k*.125,-.101,.313]],.012))
 let sleeve=m(elbow,hide,0,-.17,0,.101,.246,.1)
 m(hand,hide,0,-.05,0,.097,.104,.062)
 let digits=[]
 for(let j=0;j<4;j++){
 let root=joint(hand,'Finger'+k+'_'+j,(j-1.5)*.042,-.104,0),tip=joint(root,'Tip'+k+'_'+j,0,-.057,0)
 m(root,hide,0,-.026,0,.022,.041,.023);m(tip,hide,0,-.017,0,.02,.035,.021);digits.push([root,tip])
 }
 m(hand,hide,-k*.085,-.072,.017,.04,.073,.041).rotation.z=-k*.6
 if(k<0){m(elbow,gun,0,-.328,0,.102,.048,.097);m(elbow,brass,k*.095,-.328,0,.018,.065,.065)}
 let thigh=joint(hips,'Hip'+k,k*.19,0,0),knee=joint(thigh,'Knee'+k,0,-.646,0),shoe=joint(knee,'Foot'+k,0,-.69,0)
 m(knee,0x262731,0,-.593,0,.155,.086,.15)
 m(shoe,cream,0,-.039,.068,.161,.148,.294);m(shoe,0xb9753d,0,-.126,.08,.168,.073,.296)
 for(let j=0;j<3;j++)box(shoe,white,0,.088-j*.018,.136+j*.047,.166,.015,.024)
 line3(shoe,ink,[[k*.151,-.035,-.02],[k*.16,-.065,.098],[k*.122,.008,.235]],.014)
 limbs.push({upperArm,digits,k,shoulder,elbow,hand,thigh,knee,shoe,sleeve})
}
line3(face,brass,[[-.044,-.024,.524],[0,0,.53],[.044,-.024,.524]],.008)
let jaw=joint(face,'Jaw',0,-.237,.382)
let bones=[];actor.traverse(o=>{if(o.isBone)bones.push(o)});actor.updateMatrixWorld();torso.bind(new T.Skeleton(bones))
let hoodie=m(chest,ink,0,.19,-.14,.41,.212,.31),pack3=m(chest,0xb44822,0,-.21,-.316,.431,.61,.21)
let laptop=label(group(actor,0,.19,.45),'MacBook Air')
box(laptop,0x9999a3,0,0,0,1.04,.035,.625)
let lid=group(laptop,0,0,.306);lid.rotation.x=.245
box(lid,0x767680,0,.305,0,1.04,.61,.031)
line3(lid,orange,[[-.115,.282,.022],[-.032,.365,.022],[.016,.318,.022],[.052,.35,.022],[.116,.282,.022]],.014)
let hello=0
function pose(t){
 let nod=Math.sin(t*1.8),typing=mode!==2&&Math.sin(t*.93)>.08,wave=clamp(Math.min(hello-t,(t-hello+2.65)*2.5),0,1),look=clamp(px/W,-1,1)
 spine.rotation.x=.07+.024*nod+(typing?.071:0);chest.rotation.y=.083*Math.sin(t*.65)
 neck.rotation.x=(typing?.035:-.17)+.03*nod;face.rotation.y=.19*look+.14*Math.sin(t*.81)+(mode===2?.38:-.08)
 face.rotation.z=.046*Math.sin(t*1.2);jaw.position.y=-.237+.008*nod
 blink.forEach((e,i)=>{e.scale.y=Math.min(1,.045+Math.abs(Math.sin(t*1.03+.6))*19);pupils[i].position.x=.019*look;brows[i].position.y=.139+.018*nod+wave*.043})
 for(let {k,shoulder,elbow,hand,thigh,knee,shoe} of limbs){
 if(mode===2){shoulder.rotation.set(-1.08,0,k*.23);elbow.rotation.set(-.76,-k*.58,0);hand.rotation.x=.53;thigh.rotation.x=-2.03;knee.rotation.x=2.31;shoe.rotation.x=-.23;thigh.rotation.z=k*.14;continue}
 if(mode===1){let stroke=.08*Math.sin(t*12+k);neck.rotation.x=.03+.045*nod;face.rotation.y=.15+.07*nod-1.2*wave;chest.rotation.y=.055*nod-.57*wave;spine.rotation.x=.091;thigh.rotation.z=0;thigh.rotation.x=-1.52;knee.rotation.x=1.55;shoe.rotation.x=0;shoulder.rotation.set(-.44+stroke*.3,0,k*.02);elbow.rotation.set(-1.41+stroke,-k*.38,0);hand.rotation.x=.39;continue}
 let hi=k>0?wave:0,stroke=typing?.078*Math.sin(t*13+k):0
 shoulder.rotation.set(-.32-hi*.63,0,k*(.14+hi*1.99));elbow.rotation.set(-1.56+stroke+hi*.55,-k*.35,hi*Math.sin(t*8)*.47)
 hand.rotation.x=.28+stroke;thigh.rotation.x=-1.53;thigh.rotation.z=.079*k
 knee.rotation.x=1.55+.19*Math.sin(t*2.12+k);shoe.rotation.x=.08+.11*Math.cos(t*2.12+k)
 }
}
