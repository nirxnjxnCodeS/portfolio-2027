const songs=SONGS,audio=new Audio
let idx=0
const elapsed=n=>Number.isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'–:––'
function timecode(){
 const pct=audio.duration?100*audio.currentTime/audio.duration:0
 seek3.value=pct;seek3.style.setProperty('--played',pct+'%')
 position3.textContent=elapsed(audio.currentTime);length3.textContent=elapsed(audio.duration)
}
audio.onloadedmetadata=timecode

function track(n,autoplay=true){
 idx=(n+songs.length)%songs.length
 let [title,a,url]=songs[idx];trackName.textContent=title;artist.textContent=a;now3.textContent=title
 status3.textContent=String(idx+1).padStart(2,'0')+' / '+songs.length;audio.src=url;timecode()
 player.style.setProperty('--tape',['#fa6e35','#91cebb','#eec35f','#e6998b'][idx%4])
 if(!library.hidden)fill()
 if(autoplay)listen()
}
function listen(){audio.play().catch(e=>{if(e.name!=='AbortError')status3.textContent='Preview unavailable. Try the next track.'})}
audio.preload='none';track(0,false)
audio.onplay=()=>{play.textContent=quick3.textContent='Ⅱ';player.classList.add('playing')}
audio.onpause=()=>{play.textContent=quick3.textContent='▶';player.classList.remove('playing')}
play.onclick=quick3.onclick=()=>audio.paused?listen():audio.pause()
audio.ontimeupdate=timecode
seek3.oninput=()=>{if(audio.duration)audio.currentTime=audio.duration*seek3.value/100}
prev.onclick=()=>track(idx-1);next.onclick=audio.onended=()=>track(idx+1);shuffle3.onclick=()=>track(idx+1+Math.floor(Math.random()*(songs.length-1)))
function fill(){results.replaceChildren();songs.forEach(([n,a],i)=>{if(!(n+' '+a).toLowerCase().includes(find3.value.toLowerCase()))return;let b=document.createElement('button');b.textContent=String(i+1).padStart(2,'0')+'   '+n+' · '+a;b.setAttribute('aria-current',i===idx);b.onclick=()=>{track(i);library.hidden=true};results.append(b)});if(!results.childElementCount)results.textContent='No matches. Try another artist.'}
browse3.onclick=()=>{library.hidden=!library.hidden;if(!library.hidden){fill();find3.focus();player.scrollTop=player.scrollHeight}};find3.oninput=fill
function panels(which){
 player.hidden=which!=='player'
 if(player.hidden)library.hidden=true
 if(!player.hidden&&document.getElementById('computer').hidden)narrate(['I picked out a few favourites. Tap the list to search all '+songs.length+' previews.'])
}
open3.onclick=()=>panels('player');close3.onclick=()=>panels()
let zoom=1,angle=0,pitch=0,angleNow=0,pitchNow=0,lens=1,focus3=new V(),target3=new V(),spin=1,evening=false,stamp=0,down3=null
function resetView(){focusName="";inspectMode(false);goLink.hidden=true;if(mode===1)actor.rotation.y=2.79;chair.rotation.y=2.79;zoom=1;angle=pitch=0;target3.set(0,0,0);tip.textContent='';panels()}
reset3.onclick=resetView;left3.onclick=()=>angle-=.35;right3.onclick=()=>angle+=.35
minus3.onclick=()=>zoom=Math.max(.7,zoom-.27);plus3.onclick=()=>zoom=Math.min(2.8,zoom+.27)
function change(){sipAt=-99;collisionAt=-99;
 resetView();loft.visible=mode===1;day.visible=mode===0;ridge.visible=mode===2;distant.visible=false
 laptop.visible=mode===0;hoodie.visible=mode!==0;pack3.visible=mode===2
 const fabric=[cream,0x352c30,0x293643][mode]
 uniform.forEach(o=>o.material.color.set(fabric))
 outerwear.forEach(o=>{o.visible=mode!==0;if(o.geometry.type==='LatheGeometry')o.material.color.set(fabric)})
 limbs.forEach(o=>o.upperArm.visible=!mode)
 limbs.forEach(o=>o.sleeve.material.color.set(mode?fabric:hide))
 actor.position.set(mode===1?-.33:0,mode===1?-.15:0,mode===1?1.11:0);actor.rotation.y=[.21,2.79,-.47][mode];actor.scale.setScalar(mode===1?1.12:1)
 sun3.intensity=[2.4,1.14,2.08][mode];edge3.intensity=mode?4:2;hello=stamp+1.85
 hello=mode===1?0:stamp+1.6;home.classList.remove("dusk");evening=false;lastScene=-1
}
function render3(t,d){
 stamp=t;ambience(t);pose(t);animateDetails(t,d);follow(t,p);actor.visible=chair.visible=!(mode===1&&focusName&&lens>1.34);;let phone=mobile()||innerWidth<=610
 angleNow+=(angle-angleNow)*.115*d;pitchNow+=(pitch-pitchNow)*.1*d;lens+=(zoom-lens)*.12*d;focus3.lerp(target3,.111*d)
 packStraps.forEach(o=>o.visible=mode===2);lightHalo.visible=warm.visible;skylight.position.x=sunset.position.x;skylight.position.y=sunset.position.y;let close=lens>1.18||!!focusName;home.classList.toggle('closeup',close);document.body.classList.toggle('zoomed',close)
 let w=home.clientWidth,h=home.clientHeight,unit=mode===0?Math.min(w*.174,h*.172):mode===1?Math.min(w/(phone?8.4:11.6),h/8.25):Math.min(w/(phone?5.9:8.9),h/5.85)
 let x=close?0:mode===0?-.054:phone?(mode===2?.09:0):mode===1?.128:.18,y=close?0:mode===0?(phone?.54:w/h>1.3?.49:.52):mode===1?(phone?.607:.515):phone?.63:.57
 if(close)y=.5
 let hw=w/unit/2,hh=h/unit/2
 Object.assign(cam,{left:-hw*(1+2*x)/lens,right:hw*(1-2*x)/lens,top:hh*2*y/lens,bottom:-hh*2*(1-y)/lens})
 cam.position.set(0,0,38);cam.updateProjectionMatrix()
 stage3.rotation.order='YXZ';stage3.rotation.set((mode===1?.215:mode===2?.08:.034)+pitchNow,angleNow+(mode===1?-.34:0)+(focusName?0:.035*px/W),0)
 stage3.position.copy(focus3).applyEuler(stage3.rotation).multiplyScalar(-1);if(mode===1)stage3.position.y-=.86
 distant.rotation.y=.15*Math.sin(angleNow);sunset.position.x=-hw*.55;sunset.position.y=evening?-.4:1.06
 distant.scale.y=1
 for(let j=0;j<mist.length;j++)mist[j].position.x=15*Math.sin(j*4)+2*Math.sin(t*.14+j)
 fans.forEach(o=>o.rotation.z=t*spin)
 r.clear();r.render(world,cam);r.clearDepth()
}
function pick(e){
 let b=el.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera({x:(e.clientX-b.left)*2/b.width-1,y:1-(e.clientY-b.top)*2/b.height},cam)
 let selected=ray.intersectObjects([...(actor.visible?[actor]:[]),...(mode===1?[loft]:mode===2?[ridge]:[])],true).find(hit=>{let f=hit.object;while(f){if(!f.visible)return false;f=f.parent}return true});let o=selected?.object;if(selected?.uv&&o===display3)screenU=selected.uv.x;else screenU=null
 while(o&&!o.userData.id)o=o.parent
 return o
}
let screenU=null,story=[],storyAt=0,deadline=0,pin=false,activeScreen=false,focusName='',lastScene=-1
const tours=[
 ["Hey, I’m Anton! I’m Niranjan’s personal bot.","He builds AI products and backend systems. Tap him for a wave.","Drag me by my cable. Or open Workshop to see where he builds."],
 ["That’s Niranjan at work. Tap the big screen to open his projects.","Drag across the desk to look around. Use + to get closer.","The tall monitor plays music. Try the lamp and PC fans, too."],
 ["We made it! This is where Niranjan goes to clear his head.","Tap the trail marker for a real trek photo, or tap the sun to change the light."]]
function narrate(list){story=list;storyAt=0;deadline=performance.now()+5900;lineNow()}
function lineNow(){words.textContent=story[storyAt];balloon.hidden=false;balloon.title='Next tip';balloon.setAttribute('aria-label',words.textContent+' Next tip')}
balloon.onclick=()=>{storyAt++;if(storyAt>=story.length)balloon.hidden=true;else lineNow();deadline=performance.now()+5900}
function follow(t,p){
 let w=home.clientWidth,h=home.clientHeight,phone=w/h<.8,deskMode=mode===1
 if(lastScene!==mode){lastScene=mode;narrate(tours[mode])}
 if(!balloon.hidden&&performance.now()>deadline&&!drag&&!reduced)balloon.click()
 if(balloon.hidden)return
 let x=w/2+p.x*u,y=h/2-p.y*u,dir=mode===2&&!phone?-1:x>w*.52?-1:1,dist=u*bot.scale.x*.63
 let bw=balloon.offsetWidth,bh=balloon.offsetHeight
 let x0=clamp(dir===1?x+dist:x-dist-bw,8,w-bw-8),y0=clamp(y-bh*.52,10,h-bh-10)
 if(!mode&&!phone&&x-bw-dist<w*.54&&x+w*.19<w){dir=1;x0=clamp(x+dist,8,w-bw-8)}
 if(!mode&&phone&&x>w*.55){dir=-1;x0=Math.max(6,x-dist-bw)}
 balloon.className=dir===1?'west':'east'
 balloon.style.transform='translate('+x0+'px,'+y0+'px)'
 balloon.style.opacity=drag?0:1
 if(phone&&mode&&y0<.32*h)balloon.style.transform='translate('+x0+'px,'+Math.max(0,.32*h)+'px)'
}
const help3={'Books':'From systems to design, I keep the reading pile right by the laptop.','Print':'That little print is a hint. Visit Summit to see the view.',
 'Niranjan':'Hey, he noticed you! Try the laptop or explore the workshop.',
 'MacBook Air':'That’s his M2 Air. I’ve opened the project browser on the big screen.',
 'Desk lamp':'A different light for a different mood. Tap again to switch back.',
 'Coffee':'Coffee break. I’ll keep an eye on the screens.',
 'RTX 5060':'RTX 5060, 32 GB RAM. I just changed the fan speed.',
 'Chair':'This chair swivels. Back to desk restores the working position.',
 'Number 7':'Real Madrid and Ronaldo. Tap Football to open Niranjan’s tournament app.',
 'Trail marker':'One step at a time. Hit Trek photo to see him above the clouds.',
 'Sunrise':'I changed the light over the ridge. Tap again to switch back.',
 'Trail':'Drag the ridge to look around. The trail marker opens the photo.',
 'Succulent':'A little green between debugging sessions.',
 'Keyboard':'I put his projects on screen. Pick one with the arrows.',
 'DeathAdder':'His Razer DeathAdder. Let’s use it to explore his projects.',
 'Window':'Bengaluru after hours. I’ll dim the lights for the view.',
 'Pegboard':'Headphones for music, number seven for football.',
 'Desk':'Use the arrows to move along the table.',
 'Screen':'Choose a project, then open it right on the display.'}
function brief(id){narrate([help3[id]||'Drag the scene to look around.']);deadline=performance.now()+4600}
function moveTo(id,x,y,z,scale,turn=0,tilt=-.18){
 focusName=id;zoom=scale;angle=turn+.17;pitch=tilt;target3.set(x,y-.86,z);inspectMode(true)
}
function inspectMode(on){document.getElementById("computer").hidden=true;activeScreen=on&&focusName==='Screen';dock.hidden=!on;home.classList.toggle('inspecting',on);screenLinks.hidden=!activeScreen;deskTour.hidden=activeScreen||!on;spot.textContent=focusName}
function openMonitor(){moveTo('Screen',.11,1.34,-.81,Math.min(home.clientWidth/(mobile()?1:1),home.clientHeight*1.65)/(Math.min(home.clientWidth/(mobile()?8.4:11.6),home.clientHeight/8.25)*3.34),.17,-.215);brief('Screen')
 const start=performance.now()
 function boot(now){
  if(!activeScreen||!document.getElementById('computer').hidden)return
  if(!reduced&&now-start<540)requestAnimationFrame(boot)
  else launchPC.click()
 }
 requestAnimationFrame(boot)}
function inspect(id,obj,e){goLink.hidden=true;
 tick(390)
 if(id==='Headphones'||id==='Speakers'||id==='Portrait monitor'){panels('player');narrate(['This is his coding soundtrack. Search by artist or shuffle a preview.']);return}
 if(id==='Pothos'){vine.rotation.z=.15;narrate(['His desk plant. Look below the leaves for a tiny mountain print.']);return}
 if(id==='Print'){go(2);return}if(id==='Books'){goLink.textContent='Read about me ↓';goLink.href='#about';goLink.hidden=false}if(id==='Niranjan'){
 hello=stamp+2.65;vy=.21
 narrate([['That’s his M2 Air. Tap it to see what he’s building.','He’s working on Orma, a voice app for remembering clinic visits.'],['Caught him mid-build. Tap the coffee cup for a break.'],['He climbs for the quiet. Tap the trail marker to see the real view.']][mode])
 return
 }
 if(id==='Desk lamp'||id==='Window'){warm.visible=!warm.visible;bulb.material.emissiveIntensity=warm.visible?1:0;sun3.intensity=warm.visible?1.14:.28}
 if(id==='RTX 5060'){spin=spin===1?5:1;moveTo(id,2.81,.98,-.18,2.45,-.21)}
 if(id==="Chair"){chair.rotation.y+=.91;actor.rotation.y=chair.rotation.y}
 if(id==='Coffee'){sipAt=stamp+.45;resetView()}
 if(id==='Sunrise'){evening=!evening;sun3.intensity=evening?.48:1.8;home.classList.toggle('dusk',evening)}
 if(id==='Trail marker'||id==='Number 7'||(!mode&&id==='MacBook Air')){
 let photo=id==='Trail marker',ball=id==='Number 7';goLink.href=photo?'#about':ball?'https://pestourney.netlify.app/':'#work';goLink.textContent=photo?'Trek photo ↓':ball?'Football ↗':'See projects ↓';goLink.hidden=false
 }
 if(id==='Curved display'||mode===1&&['Keyboard','DeathAdder','MacBook Air'].includes(id)){
 if(activeScreen&&id==='Curved display'&&e){let x=screenU??e.clientX/innerWidth;if(x<.36)showSlide(slide-1);else if(x>.64)showSlide(slide+1);else window.open(projects[slide][3],'_blank','noopener');return}
 openMonitor();return
 }
 if(mode===1&&['Desk','Pegboard','Succulent','Window','Number 7'].includes(id)&&obj){let pt=obj.getWorldPosition(new V());stage3.worldToLocal(pt);moveTo(id,pt.x,pt.y,pt.z,1.75,.17,-.04)}
 brief(id)
}
function drift(delta){if(mode!==1)return
 if(activeScreen){showSlide(slide+delta);return}
 moveTo('Desk',clamp(target3.x+delta*.92,-2.8,2.8),1.06,-.25,Math.max(1.7,zoom),.17,-.03)}
panLeft.onclick=()=>drift(-1);panRight.onclick=()=>drift(1)
exit3.onclick=()=>{resetView();narrate(tours[mode])}
pc3.onclick=openMonitor;across.onclick=()=>moveTo('Desk',-1.89,1.06,-.25,1.88,.17,-.03)
projectPrev.onclick=()=>showSlide(slide-1);projectNext.onclick=()=>showSlide(slide+1)
el.addEventListener('wheel',e=>{if(mode!==1||!focusName||activeScreen)return;e.preventDefault();zoom=clamp(zoom*Math.exp(-.001*e.deltaY),1.35,5.7)},{passive:false})

el.onpointerdown=e=>{down3=[e.clientX,e.clientY,angle,pitch,target3.x,target3.y];el.setPointerCapture(e.pointerId)}
el.onpointermove=e=>{if(down3&&focusName&&!activeScreen){target3.x=clamp(down3[4]-(e.clientX-down3[0])*6/innerWidth,-3.18,3.18);target3.y=clamp(down3[5]+(e.clientY-down3[1])*4/innerHeight,-1.4,2.42);return}if(down3&&!activeScreen){angle=down3[2]+(e.clientX-down3[0])*.009;pitch=clamp(down3[3]+(e.clientY-down3[1])*.004,-.26,.56);tip.textContent=''}else if(e.pointerType==='mouse'){let id=pick(e)?.userData.id;tip.textContent=id||'';el.style.cursor=id?'pointer':'grab'}}
el.onpointerleave=()=>tip.textContent=''
el.onpointerup=e=>{if(down3&&Math.hypot(e.clientX-down3[0],e.clientY-down3[1])<6){let item=pick(e);if(item)inspect(item.userData.id,item,e);else if(mode===2&&Math.abs(e.clientX/innerWidth-.36)<.16&&Math.abs((e.clientY-home.getBoundingClientRect().top)/home.clientHeight-.594)<.16)inspect('Sunrise');else panels()}down3=null}
el.onpointercancel=()=>down3=null
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!player.hidden)panels();else resetView()}})
change()
requestAnimationFrame(frame)
