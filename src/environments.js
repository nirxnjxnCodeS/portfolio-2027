const wood3=0x875137,oak=0x583327,teal=0x16483f
world.add(new T.HemisphereLight(0xfff8eb,0x9995ac,1.4))
const sun3=new T.DirectionalLight(0xffe7c5,2.5),edge3=new T.DirectionalLight(0xffaf67,2.8)
world.add(sun3,edge3);sun3.position.set(4,6,5);edge3.position.set(-3,2,-4)
r.autoClear=false
const steel=0x22232c
function paint(w,h,fn){
 let cv=document.createElement('canvas');cv.width=w;cv.height=h;let q=cv.getContext('2d');fn(q,w,h)
 let map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;return map
}
function card(parent,map,w,h,x,y,z){let o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}));o.position.set(x,y,z);parent.add(o);return o}
let sh=paint(128,128,q=>{let a=q.createRadialGradient(64,64,2,64,64,64);a.addColorStop(0,'#140d1999');a.addColorStop(1,'#140d1900');q.fillStyle=a;q.fillRect(0,0,128,128)})
function shade(o,w,h,x,y,z){let f=card(o,sh,w,h,x,y,z);f.rotation.x=-PI/2;f.material.depthWrite=false;return f}
const desk=label(group(loft,0,0,0),"Desk")
box(desk,wood3,0,0,-.46,7,.16,2.21)
box(desk,0x36202a,0,-1.12,-1.49,6.88,2.19,.11)
box(desk,0x302d38,0,-2.26,0,7.45,.12,4.7)
for(let k of [-1,1])box(desk,oak,k*3.23,-1.08,-.46,.27,2.26,2.1)
let wall=box(loft,0x201923,0,1.28,-1.7,7.38,5.76,.15)
for(let j=0;j<27;j++)box(loft,oak,-3.55+j*.274,1.63,-1.59,.23,4.83,.1)
let board=paint(512,256,q=>{q.fillStyle='#a96b43';q.fillRect(0,0,512,256);q.fillStyle='#513020';for(let i=7;i<512;i+=14)for(let j=7;j<256;j+=14){q.beginPath();q.arc(i,j,2,0,7);q.fill()}})
label(card(loft,board,3.45,1.64,1.79,3.13,-1.48),"Pegboard")
let window3=paint(512,512,q=>{q.fillStyle='#142444';q.fillRect(0,0,512,512);for(let i=0;i<600;i++){let x=Math.random()*512,y=Math.random()*512;q.fillStyle=i%5?'#7486d5':'#ffba66';q.fillRect(x,y,i%3+1,i%3+1)}})
label(card(loft,window3,2.74,3.3,-2.1,2.13,-1.49),"Window")
box(loft,ink,-2.1,2.13,-1.45,.06,3.3,.06)
const kit=label(group(loft,1.29,3.13,-1.36),'Number 7')
box(kit,white,0,-.01,0,.71,.91,.05)
for(let k of [-1,1])box(kit,cream,k*.433,.25,0,.24,.36,.061).rotation.z=k*.48
line3(kit,ink,[[-.14,.19,.041],[.14,.19,.041],[-.06,-.265,.041]],.041)
const phones=label(group(loft,2.51,3.11,-1.21),'Headphones')
ring(phones,ink,0,.06,0,.347,.045)
for(let k of [-1,1])m(phones,steel,k*.316,-.101,0,.106,.238,.14)
function screen3(id,x,w,h,tilt){
 let mon=label(group(loft,x,1.34,-.81),id);mon.rotation.y=tilt
 box(mon,ink,0,-.72,-.126,.115,1.08,.123);box(mon,steel,0,-1.23,0,.71,.061,.4)
 const curve=w>2?.42:.005,rad=w/curve
 let map=paint(w>2?960:360,540,(q,width,height)=>{
 let gr=q.createLinearGradient(0,0,width,height);gr.addColorStop(0,'#101628');gr.addColorStop(1,'#382142');q.fillStyle=gr;q.fillRect(0,0,width,height)
 q.font='bold 27px monospace';q.fillStyle='#efb871';q.fillText(w>2?'nirxnjxn  /  studio':'01   NOW PLAYING',26,54)
 if(w>2){for(let j=0;j<17;j++){q.strokeStyle='hsl('+(15+j*13)+' 89% 65%)';q.lineWidth=3;q.beginPath();for(let a=0;a<width;a+=4)q.lineTo(a,285+Math.sin(a*.008+j*.116)*116+30*Math.sin(a*.017)+j*4);q.stroke()}}
 else {q.fillStyle='#ff6a2c';q.beginPath();q.arc(180,239,132,0,7);q.fill();q.fillStyle='#1f1730';q.beginPath();q.arc(180,239,37,0,7);q.fill();q.fillStyle='white';q.fillText('◀    ▶    ▶▶',67,459)}
 })
 for(let j=0;j<2;j++){
 let g=new T.CylinderGeometry(rad,rad,h-j*.09,52,1,true,PI-curve/2+j*.033/rad,curve-j*.066/rad)
 let o=new T.Mesh(g,new T.MeshBasicMaterial({color:j?0xffffff:ink,map:j?map:null,side:T.DoubleSide}));o.position.z=rad+j*.013;mon.add(o)
 if(j){let uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i))}
 }
}
screen3('Curved display',.11,2.68,1.43,0);screen3('Portrait monitor',1.995,1.017,1.99,-.29)
let tower=label(group(loft,3.015,.99,-.56),'RTX 5060')
box(tower,steel,0,0,0,.801,1.8,1.31)
let fans=[]
for(let j=-1;j<=1;j++){
 let fan=group(tower,0,j*.556,.668);fans.push(fan);glow(ring(fan,0xff5510,0,0,0,.229,.023))
 for(let a=0;a<6;a++){let blade=group(fan);blade.rotation.z=a*PI/3;m(blade,0x734c35,.109,0,0,.097,.037,.012).rotation.z=.38}
}
const lamp3=label(group(loft,-2.79,.098,-.7),'Desk lamp')
line3(lamp3,steel,[[0,0,0],[-.218,1.3,0],[-.15,2.31,0],[.62,2.83,0]],.054)
m(lamp3,steel,0,0,0,.316,.07,.31)
m(lamp3,0xc85220,.64,2.69,0,.386,.27,.38)
const bulb=glow(m(lamp3,0xffb746,.64,2.52,0,.298,.135,.29)),warm=new T.PointLight(0xffa854,12,6)
warm.position.set(.64,2.29,.1);lamp3.add(warm)
for(let k of [-1,1]){
 let sp=label(group(loft,k*1.39,.394,-.188),'Speakers')
 box(sp,wood3,0,0,0,.38,.62,.34)
 m(sp,black,0,-.038,.18,.146,.144,.03);m(sp,brass,0,.179,.18,.042,.042,.024)
}
const keys3=label(group(loft,.23,.126,.174),'Keyboard')
box(keys3,steel,0,0,0,1.42,.074,.51)
for(let j=0;j<4;j++)for(let i=0;i<13;i++)box(keys3,i===12?orange:cream,(i-6)*.105,.044,(j-1.5)*.109,.093,.048,.096)
let mouse=label(m(loft,ink,1.27,.143,.257,.123,.084,.184),'DeathAdder')
let mug=label(group(loft,.728,.105,.501),'Coffee')
profile(mug,cream,[[0,0],[0,.126],[.298,.147],[.299,0]]);m(mug,oak,0,.301,0,.128,.009,.128);ring(mug,cream,-.153,.157,0,.083,.02)
shade(loft,.64,.64,.728,.086,.501)
let chair=label(group(loft,-1.84,-.441,1.191),'Chair')
m(chair,0x6f3824,0,0,0,.65,.143,.63);m(chair,0x6f3824,0,.718,-.488,.63,.875,.185)
box(chair,ink,0,-.884,0,.13,1.72,.13);m(chair,ink,0,-1.69,0,.703,.077,.7)
shade(loft,2.3,1.8,-1.84,-2.18,1.18)
const rock=label(group(ridge),'Trail')
for(let i=0;i<75;i++){
 let a=i*7.3,x=Math.cos(a)*((i%8)*.52),z=Math.sin(a)*1.16-1.62
 let stone=m(rock,[0x444254,0x655352,0x534047][i%3],x,-1.78-Math.abs(x)*.15,z,1.15,.93+.2*Math.sin(a),1,new T.DodecahedronGeometry(1,0));stone.rotation.y=a
}
m(rock,0x584947,0,-.69,-.416,1.34,.73,1.01,new T.DodecahedronGeometry(1,1))
let distant=group(world)
for(let j=0;j<5;j++){
 let g=new T.PlaneGeometry(74,12,180,8),v=g.attributes.position
 for(let i=0;i<v.count;i++){let x=v.getX(i),y=v.getY(i),height=Math.sin(x*.78+j*7)+.51*Math.sin(x*1.88+j)+.22*Math.sin(x*5+j)+.2*Math.sin(x*9);v.setXYZ(i,x,y+height*(y+6)/12,Math.cos(x+j)*.47+height*.24)}
 g.computeVertexNormals();let range=new T.Mesh(g,new T.MeshStandardMaterial({color:[0x222642,0x383852,0x705567,0xc68a82,0xf0ada0][j],flatShading:true,side:T.DoubleSide}));range.position.set(0,-8.63+j*.47,-5-j*3);distant.add(range)
}
let sunset=label(glow(m(distant,0xffea9e,-2.8,1,-13,.445,.445,.445)),'Sunrise')
let haze=paint(256,128,q=>{let g=q.createRadialGradient(128,64,1,128,64,62);g.addColorStop(0,'#fff1d94b');g.addColorStop(1,'#fff1d900');q.fillStyle=g;q.fillRect(0,0,256,128)})
let mist=[]
for(let j=0;j<32;j++){let f=card(distant,haze,9,.91,Math.sin(j*4)*15,-1.8+Math.cos(j*1.5)*1.14,-4.1-j%7);f.material.depthWrite=false;mist.push(f)}
let staff=label(group(ridge,1.62,.03,-.58),'Trail marker')
box(staff,oak,0,.316,0,.102,3.24,.1)
let sign=paint(512,116,q=>{q.fillStyle='#b34a1e';q.fillRect(0,0,512,116);q.font='bold 47px monospace';q.fillStyle='white';q.fillText('← ONE STEP',92,74)})
card(staff,sign,1.61,.39,0,1.54,.064)
const timber=paint(512,256,q=>{
 q.fillStyle='#b4744c';q.fillRect(0,0,512,256)
 for(let j=0;j<630;j++){
 q.strokeStyle=j%2?'#24151e23':'#f8bb7a21';q.lineWidth=Math.random()*1.8;q.beginPath();let y=Math.random()*256
 for(let i=0;i<22;i++)q.lineTo(i*25,y+2*Math.cos(i*.7+y/21)+Math.random())
 q.stroke()}
})
desk.children[0].material.map=timber;desk.children[0].material.color.set(white)
shade(loft,3.6,1.01,0,.09,-.8);shade(loft,1.3,1.83,3,.09,-.55);shade(loft,2.03,.822,.24,.09,.21);shade(loft,1.3,1.1,-2.8,.09,-.7)
let lightHalo=card(lamp3,haze,3.7,1.75,.65,2.4,.2);lightHalo.material.color.set(0xff913c);lightHalo.material.blending=T.AdditiveBlending;lightHalo.material.depthWrite=false
let skylight=card(distant,haze,5.6,2.5,0,0,-12);skylight.material.blending=T.AdditiveBlending;skylight.material.depthWrite=false
const cactus=group(loft,-3.13,.082,.18)
profile(cactus,0xd99863,[[0,0],[0,.146],[.347,.215],[.35,0]])
for(let j=0;j<15;j++){
 let sprout=group(cactus,0,.36,0);sprout.rotation.y=j*2.4;sprout.rotation.z=.31+j*.07
 m(sprout,j%2?0x33734b:0x87a04d,0,.25,0,.084,.284,.05)
}
label(cactus,'Succulent')
for(let j=0;j<3;j++)m(chest,brass,0,.138-j*.067,.269,.015,.014,.015)
let packStraps=[]
for(let k of [-1,1])packStraps.push(line3(chest,0x9b3e19,[[k*.26,.14,-.3],[k*.29,.212,.016],[k*.274,.066,.21],[k*.283,-.218,.193],[k*.34,-.442,.047]],.043))
let turf=group(ridge)
for(let j=0;j<80;j++){
 let x=Math.sin(j*7)*2.8;if(Math.abs(x)<1.25)continue
 let blade=m(turf,j%2?0xe89c4a:0xae6131,x,-.84-.14*Math.abs(x),-.8+Math.sin(j*17)*.3,.028,.32+Math.cos(j)*.162,.028,new T.ConeGeometry(1,2,4));blade.rotation.z=Math.cos(j)*.62
}
m(rock,0x3c3846,0,-2.76,-1.4,4.85,1.97,2.05,new T.DodecahedronGeometry(1,1))
