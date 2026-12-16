const smooth=(x)=>{x=clamp(x,0,1);return x*x*(3-2*x)}
const beat=(x,r=.25)=>smooth(x/r)*smooth((1-x)/r)
let sipAt=-99,collisionAt=-99,restAt=performance.now(),nextHit=0
const homeCup=mug.position.clone(),downArm=new V(0,-1,0)
for(let ev of ['pointermove','pointerdown','keydown','scroll'])window.addEventListener(ev,()=>restAt=performance.now(),{passive:true})
function reach(l,target,amount){
 if(amount<=0)return
 const {shoulder:a,elbow:b,hand:h,k}=l,base=a.position
 const end=chest.worldToLocal(target.clone()),dir=end.clone().sub(base)
 const len=clamp(dir.length(),.095,.804);dir.normalize()
 const pole=new V(.85*k,-1,-.53);pole.addScaledVector(dir,-dir.dot(pole)).normalize()
 const along=(.418**2-.39**2+len*len)/(2*len)
 const upper=dir.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,.418**2-along**2)))
 const lower=dir.clone().multiplyScalar(len).sub(upper)
 const q=new T.Quaternion().setFromUnitVectors(downArm,upper.normalize())
 const q2=new T.Quaternion().setFromUnitVectors(downArm,lower.normalize())
 a.quaternion.slerp(q,amount);b.quaternion.slerp(q.clone().invert().multiply(q2),amount)
 h.rotation.x*=1-amount
}
function animateDetails(t,d){
 if(reduced)return
 const sleepy=smooth(((performance.now()-restAt)/1000-45)/3)
 const react=beat((t-collisionAt)/1.25),adjust=mode===0?beat(((t+11)%23-17)/2.35,.39):0
 const stretch=mode!==2?beat(((t+5)%34-28)/3.7,.3):0
 const range=clamp((hello-t),0,1),busyNow=t-sipAt
 const sip=mode===1?beat(busyNow/4.7,.37):0,hold=mode===1?beat((busyNow+.45)/5.6,.11):0
 const idle=(1-hold)*(1-sleepy)*(1-range)
 const lift=stretch*idle,glasses=adjust*idle*(1-lift)
 const gaze=new V();face.getWorldPosition(gaze);gaze.project(cam)
 const dx=p.x/W-gaze.x,dy=p.y/H-gaze.y
 if(drag&&t>nextHit&&Math.hypot(dx*W,dy*H)<1.05){nextHit=t+2.2;collisionAt=t;narrate(['Easy! Those glasses are new.']);tick(175)}
 const watching=mode===1?0:clamp((drag?1:.32+.33*Math.sin(t*.72))*(1-sleepy),0,1)
 face.rotation.y+=watching*clamp(dx*1.5,-.37,.37)
 if(mode!==1&&!drag)face.rotation.y=clamp(face.rotation.y,mode===2?.12:-.41,mode===2?.72:.29)
 face.rotation.x=-watching*clamp(dy*1.1,-.22,.31)-.24*react-.12*sip+.31*sleepy
 face.rotation.z+=.21*react
 const grin=range*.65+react*.35+.28*watching
 jaw.scale.x=1+.093*grin
 jaw.position.y+=.013*grin
 brows[1].position.y+=.032*grin
 neck.rotation.x-=.105*grin;spine.rotation.x+=.23*sleepy-.21*lift-.14*react
 chest.rotation.z=.049*glasses+.03*Math.sin(t*1.9)
 for(let i=0;i<2;i++){
 blink[i].scale.y*=1-sleepy*.95-react*.68-.09*grin
 pupils[i].position.y=clamp(dy*.055,-.012,.017)*watching
 brows[i].position.y+=.044*react
 }
 for(let l of limbs){
 let {k,shoulder,elbow,hand,digits}=l
 shoulder.rotation.z+=k*lift*2.63;elbow.rotation.x+=lift*1.25
 let typing=mode!==2?(1-lift)*(1-sleepy)*(1-hold)*(1-range)*(1-glasses):0
 digits.forEach(([root,tip],i)=>{
 let tap=Math.max(0,Math.sin(t*(9+i*.69)+i*2.3+k*1.7))**4*typing
 root.rotation.x=.16+.46*tap-.4*hold;tip.rotation.x=.28+.31*tap+.43*hold
 root.rotation.z=.052*(i-1.5)*(1+range)
 })
 }
 if(glasses>0)reach(limbs[1],face.localToWorld(new V(.35,-.12,.555)),glasses)
 mug.position.copy(homeCup);mug.rotation.set(0,0,0)
 if(hold>0){
 let mouth=loft.worldToLocal(face.localToWorld(new V(.04,-.51,.681)))
 mug.position.lerp(mouth,sip);mug.position.y+=Math.sin(sip*Math.PI)*.18
 mug.rotation.x=-.38*sip
 reach(limbs[0],mug.localToWorld(new V(-.141,.146,.077)),hold)
 }
}
