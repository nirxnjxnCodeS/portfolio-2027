window.onerror=(err,url,l)=>{tip.textContent||=String(err)+' at '+l}
let initialized=false,mode=0,W,H,u,px=0,py=0,drag=false,vx=0,vy=0,last=0,busy=false,quiet=true,ctx
const buttons=[...document.querySelectorAll('#scenes button')], bot=group(s),arms=[],eyes=[],mobile=()=>W/H<.8
home.append(el);c.position.z=16;r.setPixelRatio(Math.min(devicePixelRatio,innerWidth<680?1.5:2))
const enamel=0xfff4dc,iron=0x493d34
m(bot,enamel,0,0,0,.56,.438,.43).material.roughness=.24
m(bot,iron,0,.005,.187,.497,.378,.272)
m(bot,0x110e15,0,.005,.211,.479,.358,.267).material.roughness=.14
for(let k of [-1,1]){
 let eye=group(bot,k*.17,.014,.466);eyes.push(eye)
 for(let j=-3;j<=3;j++)for(let i=-1;i<=1;i++)if(Math.abs(j)+Math.abs(i)<4)glow(m(eye,0xff7615,.025*i,.026*j,0,.011,.011,.012))
 m(bot,iron,k*.51,0,0,.077,.145,.144);m(bot,orange,k*.55,0,0,.058,.108,.107)
 for(let z of [-1,1]){
 let a=group(bot,k*.4,-.21,z*.14);arms.push(a)
 m(a,iron,0,0,0,.077,.078,.078)
 m(a,enamel,0,-.12,0,.066,.146,.071)
 let shin=group(a,0,-.234,0);shin.rotation.z=-k*.91
 m(shin,iron,0,0,0,.066,.064,.068);m(shin,iron,0,-.084,0,.032,.091,.034)
 m(shin,enamel,0,-.162,0,.072,.102,.062)
 m(shin,orange,0,-.244,0,.047,.026,.046)
 }}
m(bot,iron,0,.427,0,.09,.075,.085)
m(bot,iron,0,.499,0,.092,.1,.096,new T.TorusGeometry(1,.23,8,28))
for(let j=-2;j<=2;j++)m(bot,iron,j*.037,-.365,.22,.011,.014,.01)
let lineMat=new T.MeshStandardMaterial({color:0xf4540b,roughness:.65}),cable
let pts=new Float32Array(210*3)
for(let i=0;i<pts.length;i++)pts[i]=Math.random()
let dustGeo=new T.BufferGeometry(),pos=new T.BufferAttribute(pts.slice(),3);dustGeo.setAttribute('position',pos)
let dust=new T.Points(dustGeo,new T.PointsMaterial({color:0xffca76,size:2.1,transparent:true,opacity:.32,sizeAttenuation:false}));s.add(dust)
function tick(n=480){
 if(quiet)return
 ctx??=new AudioContext();ctx.resume()
 let osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime
 osc.frequency.setValueAtTime(n,t);osc.frequency.exponentialRampToValueAtTime(n*1.65,t+.12)
 gain.gain.setValueAtTime(.035,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.18)
 osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(t+.2)
}
sound.onclick=()=>{quiet=!quiet;sound.textContent='◖))　'+(quiet?'Off':'On');tick()}
function clock(){document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST'}
clock();setInterval(clock,15000)
function resize(){let w=home.clientWidth,h=home.clientHeight;u=Math.min(w*.139,h*.137);W=w/u/2;H=h/u/2;Object.assign(c,{left:-W,right:W,top:H,bottom:-H});c.updateProjectionMatrix();r.setSize(w,h);bot.scale.setScalar(mobile()?.73:mode?.64:.82)}
function set(n){art.style.background="";
 mode=n;document.body.className=['day','night','peak'][n]
 buttons.forEach((b,i)=>{b.classList.toggle('active',i===n);b.setAttribute('aria-pressed',n===i)})
 nameplate.innerHTML=['Niranjan','After <span>hours</span>','The <span>summit</span>'][n]+(n?'':'<i>.</i>')
 copy.textContent=['I build AI products and backend systems.','Coffee, two monitors and whatever I’m building after work.','One step at a time. That’s how I build things, too.'][n]
 jump.href=n===1?'#work':'#contact';jump.textContent=n===1?'See my projects ↘':'Get in touch ↘'
 dust.visible=n===2;key.intensity=n===1?1.25:2.3;rim.intensity=n===1?5:3;resize();if(initialized)change()
}
function go(n){
 if(busy||mode===n)return
 tick(260);if(reduced)return set(n)
 busy=true
 wipe.animate([{transform:'translateY(-110%)'},{transform:'translateY(0)',offset:.46},{transform:'translateY(0)',offset:.53},{transform:'translateY(110%)'}],{duration:830,easing:'ease-in-out'})
 setTimeout(()=>{set(n);nameplate.animate([{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'none'}],{duration:620,easing:'ease-out'})},402)
 setTimeout(()=>busy=false,845)
}
buttons.forEach((b,i)=>b.onclick=()=>go(i));onresize=resize;set(0)
let startY,slack=0
cord.onpointerdown=e=>{startY=e.clientY;cord.setPointerCapture(e.pointerId)}
cord.onpointermove=e=>{if(cord.hasPointerCapture(e.pointerId)){slack=Math.min(125,Math.max(0,e.clientY-startY));cord.style.height='calc(17% + '+slack+'px)'}}
cord.onlostpointercapture=()=>{cord.style.height='';slack=0}
cord.onclick=()=>go(mode===1?0:1)
function point(e){px=e.clientX/u-W;py=H-(e.clientY-home.getBoundingClientRect().top)/u}
home.addEventListener('pointermove',point)
grab.onpointerdown=e=>{point(e);drag=true;grab.setPointerCapture(e.pointerId);hint.style.opacity=0;tick()}
grab.onlostpointercapture=()=>{drag=false;tick(690);vx+=.13;vy+=.12}
grab.onclick=e=>{narrate(tours[mode]);if(!e.detail){vy=.28;vx=.19;tick()}}
onkeydown=e=>{if(!document.getElementById("computer").hidden)return;if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT'||scrollY>home.offsetHeight*.5)return;if(activeScreen&&e.key.startsWith("Arrow")){drift(e.key==="ArrowRight"?1:-1);return}if(e.key==='ArrowRight')go((mode+1)%3);if(e.key==='ArrowLeft')go((mode+2)%3)}
let p=bot.position
function frame(ms){
 requestAnimationFrame(frame);if(scrollY>home.offsetHeight||document.hidden||!document.getElementById("computer").hidden)return
 if((reduced||mobile())&&ms-last<31)return
 let d=Math.min(1.6,(ms-last)/16.67),t=reduced?0:ms/1000;last=ms
 let narrow=mobile(),ax=W*(narrow?(mode?-.28:-.28):mode===1?-.38:.48),x=W*(narrow?(mode?-.77:.56):[.35,-.24,.11][mode]),y=H*(narrow?(mode?.22:.38):[.46,.55,.48][mode])
 
 if(mode===1){x=W*(narrow?-.75:-.73);y=H*(narrow?.207:.66)}if(mode===2){x=W*(narrow?-.73:.11);y=H*(narrow?.22:.61)}if(!mode){x=W*(narrow?.58:.31);y=H*(narrow?.39:.452)}
 if(activeScreen){x=W*.83;y=H*.70}let tx=drag?px:x+.19*Math.sin(1.64*t),ty=drag?py:y+.095*Math.sin(3.28*t)
 vx=(vx+(tx-p.x)*(drag?.23:.026)*d)*Math.pow(drag?.5:.936,d);vy=(vy+(ty-p.y)*(drag?.23:.045)*d)*Math.pow(drag?.5:.9,d)
 p.x=T.MathUtils.clamp(p.x+vx*d,.68-W,W-.68);p.y=T.MathUtils.clamp(p.y+vy*d,.73-H,H-.73)
 bot.rotation.set(.12*Math.sin(t*1.5)+.15*Math.tanh(p.y-py),.46*Math.tanh((px-p.x)*.6),T.MathUtils.clamp(-vx*1.6+(ax-p.x)*.12,-.85,.85))
 eyes.forEach(o=>o.scale.y=drag?.27:Math.min(1,.04+Math.abs(Math.sin(t*.94))*17))
 arms.forEach((o,i)=>o.rotation.z=(i<2?-1:1)*(.77+.32*Math.sin(t*3+i)+(drag?.7:0)))
 fly(t);let attach=bot.localToWorld(new T.Vector3(0,.56,0))
 if(!cable){
  cable=new T.Mesh(new T.TubeGeometry(new T.LineCurve3(new T.Vector3(),new T.Vector3(1,0,0)),24,.034,9),lineMat)
  s.add(cable)
 }
 const wire=new T.CubicBezierCurve3(new T.Vector3(ax,H+.2,0),new T.Vector3(ax,H-.56,0),new T.Vector3(attach.x-vx*2,attach.y+.6,0),attach)
 cable.visible=mode!==2&&!(narrow&&mode)
 if(cable.visible){
  const {position,normal}=cable.geometry.attributes
  const centre=new T.Vector3(),direction=new T.Vector3()
  for(let j=0;j<=24;j++){
   wire.getPoint(j/24,centre);wire.getTangent(j/24,direction)
   for(let k=0;k<=9;k++){
    const a=2*Math.PI*k/9,n=j*10+k
    const x=-direction.y*Math.cos(a),y=direction.x*Math.cos(a),z=Math.sin(a)
    position.setXYZ(n,centre.x+x*.034,centre.y+y*.034,centre.z+z*.034)
    normal.setXYZ(n,x,y,z)
   }
  }
  position.needsUpdate=normal.needsUpdate=true;cable.frustumCulled=false
 }
 let size=u*1.55*bot.scale.x;Object.assign(grab.style,{width:size+'px',height:size+'px',transform:'translate('+((W+p.x)*u-size/2)+'px,'+((H-p.y)*u-size/2)+'px)'})
 for(let i=0;i<210&&mode;i++){let j=i*3;pos.setXYZ(i,W*(2*((pts[j]+t*.013*pts[j+2])%1)-1),H*(2*((pts[j+1]+t*.029)%1)-1),pts[j+2])}
 pos.needsUpdate=true;render3(t,d);r.render(s,c)
}
grab.style.left=grab.style.top='0';p.set(1.5,2,0)
const flock=group(s),wings=[]
for(let j=0;j<6;j++){
 let bird=group(flock,j*.35,Math.sin(j*2)*.18+j*.08,-1)
 for(let k of [-1,1]){
 let wing=group(bird);wings.push([wing,k,j]);m(wing,0x283541,k*.061,0,0,.067,.011,.024);m(wing,0x283541,k*.135,-.013,0,.026,.008,.016).rotation.z=-.49*k
 }}
function fly(t){
 flock.visible=mode===2
 if(!flock.visible)return
 flock.position.set(W+1-(t*.52)%(2*W+4),H*(mobile()?0:-.1)+.19*Math.sin(t*.8),0)
 for(let [o,k,j] of wings)o.rotation.z=k*(.26+.42*Math.sin(t*5+j*1.6))
}
