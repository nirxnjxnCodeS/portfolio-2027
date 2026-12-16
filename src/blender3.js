const sculptData=MESHES
function decode3(txt,Type){let a=atob(txt),bytes=new Uint8Array(a.length);for(let j=0;j<a.length;j++)bytes[j]=a.charCodeAt(j);return new Type(bytes.buffer)}
for(let [name,[shade3,verts,indices]] of Object.entries(sculptData)){
 let g=new T.BufferGeometry(),attr=Float32Array.from(decode3(verts,Int16Array),x=>x/12000)
 g.setAttribute('position',new T.BufferAttribute(attr,3));g.setIndex(new T.BufferAttribute(decode3(indices,Uint16Array),1));g.computeVertexNormals()
 let piece=new T.Mesh(g,new T.MeshStandardMaterial({color:parseInt(shade3,16),roughness:name==='Portrait'?.76:.54,side:T.DoubleSide}))
 if(name==='Trousers'||name==='Thigh'){for(let l of limbs)(name==='Thigh'?l.thigh:l.knee).add(piece.clone())}
 else if(name==='Smile'||name==='Lip'){piece.position.set(0,.237,-.382);jaw.add(piece)}
 else if(name==='Brow'){
 for(let j=0;j<2;j++){
 let part=g.clone(),tri=[]
 for(let a=0;a<g.index.count;a+=3){let ix=g.index.array.slice(a,a+3);if((attr[ix[0]*3]>0)===(j===1))tri.push(...ix)}
 part.setIndex(tri);let obj=new T.Mesh(part,piece.material);obj.position.copy(brows[j].position).multiplyScalar(-1);brows[j].add(obj)
 }
 }
 else face.add(piece)
}
face.scale.set(.99,.965,.975)
const portrait=face.children.find(o=>o.isMesh&&o.geometry.attributes.position.count>10000)
if(portrait){
 const a=portrait.geometry.attributes.position,colors=[]
 for(let i=0;i<a.count;i++){
  const x=Math.abs(a.getX(i)),y=a.getY(i),z=a.getZ(i)
  const stubble=clamp((-y-.29+.16*x)*6,0,1)*(.19+.09*Math.sin(i*413))
  const blush=Math.exp(-(((x-.261)/.12)**2+((y+.135)/.085)**2))*clamp(z*4,0,1)
  const light=1-stubble-.23*clamp((y-.12)*6,0,1)
  colors.push(light,light-.24*blush,light-.15*blush)
 }
 portrait.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 portrait.material.vertexColors=true
}

let knit=paint(128,128,q=>{q.fillStyle='#ffffff';q.fillRect(0,0,128,128);for(let i=0;i<128;i+=8)for(let j=0;j<128;j+=8){q.strokeStyle='#dfdbd8';q.lineWidth=2;q.beginPath();q.moveTo(i,j);q.lineTo(i+4,j+6);q.lineTo(i+8,j);q.stroke()}})
knit.wrapS=knit.wrapT=T.RepeatWrapping;knit.repeat.set(6,3)
uniform.forEach(o=>{o.material.map=knit;o.material.bumpMap=knit;o.material.bumpScale=.004})
let roomWindow=new T.TextureLoader().load('data:image/png;base64,RAIN')
roomWindow.colorSpace=T.SRGBColorSpace
loft.children.find(o=>o.material?.map===window3).material.map=roomWindow
chair.position.set(-.33,-.355,1.11);chair.rotation.y=2.79
keys3.position.set(.014,.136,.316);mouse.position.set(.984,.155,.319)
const deskMac=label(group(loft,-1.878,.116,-.096),'MacBook Air');deskMac.rotation.y=.39
box(deskMac,0x91959d,0,0,0,1.18,.039,.751)
let mb=group(deskMac,0,0,-.36);mb.rotation.x=-.201
box(mb,steel,0,.383,0,1.18,.755,.041)
let code3=paint(440,270,(q)=>{q.fillStyle='#13192a';q.fillRect(0,0,440,270);q.fillStyle='#f1d7af';q.font='bold 28px monospace';q.fillText('> nirxnjxn',29,50);for(let i=0;i<9;i++){q.fillStyle=['#ed7754','#dec9fb','#8adaea'][i%3];q.fillRect(31+i%4*14,76+i*19,110+Math.sin(i)*85,7)}})
card(mb,code3,1.11,.68,0,.382,.024)
box(deskMac,steel,0,.027,-.04,1.054,.016,.393)
const projects=[
 ['Orma','01  /  VOICE AI','When the dose is unclear, ask again.','https://orma-demo-nine.vercel.app/'],
 ['Firewall','02  /  AGENT SAFETY','Check the transaction before signing.','https://github.com/nirxnjxnCodeS/Agent-Transaction-Firewall'],
 ['sysdesign.fyi','03  /  ARCHITECTURE','Build a system one component at a time.','https://sysdesign-fyi.vercel.app/'],
 ['Clippx','04  /  VIDEO','Catch the moment live chat takes off.','https://github.com/nirxnjxnCodeS/Clippx-tool']]
const monitor=loft.children.find(o=>o.userData.id==='Curved display')
const display3=monitor.children.at(-1),monitorMap=display3.material.map,displayCtx=monitorMap.image.getContext('2d')
let slide=0
function showSlide(i){
 slide=(i+4)%4;projectLink.href=projects[slide][3];projectLink.textContent='Open '+projects[slide][0]+' ↗';let q=displayCtx,[title,tag,desc]=projects[slide]
 q.fillStyle=['#123b37','#222333','#312353','#42201d'][slide];q.fillRect(0,0,960,540)
 q.fillStyle='#ffad67';q.font='bold 23px monospace';q.fillText(tag,56,77)
 q.fillStyle='#fff7e7';q.font='bold 106px Arial';q.fillText(title,48,211)
 q.font='31px Arial';q.fillText(desc,56,276)
 for(let j=0;j<91;j++){let h=10+Math.abs(74*Math.sin(j*.131+i)*Math.cos(j*.311));q.fillStyle=j%3?'#ffa966':'#ff7247';q.fillRect(54+j*9.32,368-h/2,5,h)}
 q.font='bold 26px monospace';q.fillStyle='#ffe7c9';q.fillText('← PREV             OPEN ↗             NEXT →',53,485)
 monitorMap.needsUpdate=true
}
showSlide(0)
const fanLight=new T.PointLight(0xff4815,1.45,2.44);fanLight.position.set(2.77,1.26,.418);loft.add(fanLight)
const cool=new T.PointLight(0x669cff,2.55,3.6);cool.position.set(.04,1.25,-.396);loft.add(cool)
let windowLight=new T.PointLight(0x819cff,2.2,3.2);windowLight.position.set(-2.42,2.18,-1.22);loft.add(windowLight)
world.traverse(o=>{if(o.isMesh&&!o.material.transparent&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}})
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun3.castShadow=true;sun3.shadow.mapSize.set(1024,1024);Object.assign(sun3.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:18});sun3.shadow.normalBias=.012;sun3.shadow.bias=-.0004
let prng=117;function random3(){prng=(prng*16807)%2147483647;return prng/2147483647}
for(let j=0;j<65;j++){let i=j%2?1:-1;let f=m(turf,j%2?0xde934b:0xb26931,i*(.63+random3()*2.04),-.87-random3()*.29,-.18-random3(),.023,.58*random3()+.16,.033,new T.ConeGeometry(1,2,5));f.rotation.z=random3()*.94-.37}
for(let o of rock.children)o.material.flatShading=true
let deskLight=new T.PointLight(0xff9950,3.2,3.2);deskLight.position.set(1.84,2.91,-.38);loft.add(deskLight)
const strip=glow(box(loft,0xffb958,.12,2.13,-.796,1.47,.028,.057))
for(let j=0;j<3;j++){
 let book=label(box(loft,[0x9a3b29,0x273636,cream][j],-2.19,.144+j*.104,.361,.82,.102,.376),'Books');book.rotation.y=.09*j
}
const poster=paint(256,256,q=>{q.fillStyle='#fff3de';q.fillRect(0,0,256,256);q.fillStyle='#e85426';q.beginPath();q.arc(146,104,67,0,7);q.fill();q.fillStyle='#172c36';q.beginPath();q.moveTo(0,175);q.lineTo(91,76);q.lineTo(141,139);q.lineTo(192,98);q.lineTo(256,175);q.fill();q.font='bold 24px monospace';q.fillText('ONE STEP.',31,221)})
label(card(loft,poster,.61,.61,.012,3.15,-1.405),'Print')

// A warm bounce under the chin, and cool light from the monitors.
const fillLight=new T.DirectionalLight(0xffdac1,1)
fillLight.position.set(-2,.35,4);world.add(fillLight)
const screenGlow=new T.PointLight(0x91cfff,1.9,3.5)
screenGlow.position.set(.1,1.33,-.21);loft.add(screenGlow)
const grain=paint(1024,256,q=>{
 q.fillStyle='#fff2df';q.fillRect(0,0,1024,256)
 for(let i=0;i<600;i++){
  const y=random3()*256
  q.strokeStyle='rgba(88,37,20,'+random3()*.17+')'
  q.beginPath();q.moveTo(0,y);q.bezierCurveTo(330,y+8,510,y-12,1024,y+random3()*9);q.stroke()
 }
})
desk.children[0].material.map=grain
desk.children[0].material.roughness=.39
const deskMat=box(desk,0x292432,.22,.091,.14,2.51,.014,.94)
for(let k of [-1,1]){
 const armrest=box(chair,0x6c3825,k*.6,.413,.042,.134,.12,.731)
 box(chair,steel,k*.6,.202,.067,.078,.407,.084)
 line3(chair,0xc28049,[[k*.57,.36,-.49],[k*.49,1.28,-.49],[k*.29,1.49,-.49],[0,1.569,-.49]],.013)
}
const vine=label(group(loft,-.23,4.04,-1.12),'Pothos')
profile(vine,0xc47649,[[0,.173],[.36,.248],[.38,.261],[.41,.251],[.41,0]])
for(let i=0;i<4;i++){
 let path=[]
 for(let j=0;j<11;j++){
  const x=(i-1.5)*.27+.126*Math.sin(j*.78+i),y=.46-j*(.1+.03*i),z=.18+.18*Math.sin(j*.31)
  path.push([x,y,z])
  const leaf=m(vine,[0x485622,0x849338,0x9b9832][j%3],x+.065*(j%2?1:-1),y,z,.091,.17,.028)
  leaf.rotation.set(-.34,i*.31,(j%2?1:-1)*.69)
 }
 line3(vine,0x5b5624,path,.013)
}
const steam=group(mug,0,.32,0)
for(let j=0;j<3;j++){
 const puff=card(steam,haze,.28,.44,0,0,0)
 puff.material.depthWrite=false
}
const keyboardLight=glow(box(keys3,orange,0,.01,.256,1.39,.009,.008))
const dawnLight=new T.DirectionalLight(0xff9552,2.6)
dawnLight.position.set(-4,1.3,-1);ridge.add(dawnLight)
for(const f of mist){world.add(f);f.material.opacity=.56}
const windGrass=new T.InstancedMesh(new T.ConeGeometry(.014,.36,4),new T.MeshStandardMaterial({color:0xd59950}),310)
const bladePose=new T.Object3D()
for(let j=0;j<310;j++){
 const x=(random3()-.5)*5
 bladePose.position.set(x,-.85-.17*Math.abs(x)+random3()*.16,-.84+random3()*.68)
 bladePose.rotation.z=-.46+random3()*.58
 bladePose.scale.y=.5+random3()
 bladePose.updateMatrix();windGrass.setMatrixAt(j,bladePose.matrix)
}
ridge.add(windGrass)
const dayShade=card(day,sh,1.71,.36,0,-.071,-.34)
dayShade.material.opacity=.5
function ambience(t){
 fillLight.intensity=mode===1?.29:evening?.52:1.15
 fillLight.color.set(mode===2&&evening?0x8ea8ff:0xffded2)
 for(const f of mist)f.visible=mode===2
 if(mode===1){
  vine.rotation.z=.026*Math.sin(t*1.2)
  keyboardLight.material.emissiveIntensity=.6+.42*Math.sin(t*2.3)
  steam.children.forEach((o,i)=>{
   const phase=(t*.58+i/3)%1
   o.position.set(.042*Math.sin(phase*7+i),phase*.55,0)
   o.material.opacity=.91*Math.sin(phase*PI)
  })
 }
 if(mode===2){
  windGrass.rotation.z=.018*Math.sin(2.1*t)+.009*Math.sin(4.3*t)
  turf.rotation.z=.021*Math.sin(2.1*t)
 }
}
