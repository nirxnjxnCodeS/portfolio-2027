;(()=>{
 const os=document.getElementById('computer')
 const space=os.querySelector('.osSpace')
 const tasks=new Map()
 let layer=0
 const clock=()=>os.querySelector('time').textContent=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})+' IST'
 setInterval(clock,15000)
 function terminal(body){
   body.innerHTML='<form><pre aria-live="polite"></pre><label>~/nirxnjxn $ <input aria-label="Terminal command" spellcheck="false" autocomplete="off"></label></form>'
   const input=body.querySelector('input'), log=body.querySelector('pre')
   const help='Commands   work   about   music   clear   exit'
   log.textContent='Welcome to my desk.\n'+help+'\n'
   input.form.onsubmit=e=>{
     e.preventDefault()
     const cmd=input.value.trim().toLowerCase()
     input.value=''
     log.textContent+='$ '+cmd+'\n'
     const app={work:'Projects',about:'About',music:'Music'}[cmd]
     if(typeof app==='string')openApp(app)
     else if(cmd==='clear')log.textContent=''
     else if(cmd==='exit')tasks.get('Terminal').remove()
     else log.textContent+=help+'\n'
     body.scrollTop=body.scrollHeight
   }
 }
 function create(name){
   const win=document.createElement('div')
   win.className='osWindow'
   win.dataset.name=name
   win.innerHTML='<div class="osTitle"><strong>'+name+'</strong><button aria-label="Minimize">−</button><button aria-label="Close window">×</button></div><div class="osBody"></div>'
   const [bar,body]=win.children
   const btn=os.querySelector('[data-app="'+name+'"]')
   const hide=()=>{win.hidden=true;btn.focus()}
   const remove=()=>{hide();win.remove();tasks.delete(name);btn.removeAttribute('data-running')}
   const show=()=>{win.hidden=false;win.style.zIndex=++layer;body.querySelector('input,a,summary')?.focus({preventScroll:true})}
   const constrain=(x,y)=>{
     win.style.left=Math.max(0,Math.min(x,space.clientWidth-win.offsetWidth))+'px'
     win.style.top=Math.max(0,Math.min(y,space.clientHeight-win.offsetHeight))+'px'
   }
   space.append(win)
   btn.dataset.running=''
   tasks.set(name,{show,remove,resize:()=>constrain(win.offsetLeft,win.offsetTop)})
   bar.children[1].onclick=hide
   bar.children[2].onclick=remove
   win.onpointerdown=()=>win.style.zIndex=++layer
   bar.onpointerdown=e=>{
     if(e.target.closest('button'))return
     const x=e.clientX-win.offsetLeft,y=e.clientY-win.offsetTop
     bar.setPointerCapture(e.pointerId)
     bar.onpointermove=p=>constrain(p.clientX-x,p.clientY-y)
     bar.onlostpointercapture=()=>bar.onpointermove=null
   }
   if(name==='Projects'){
     const list=[...projects,['PES Tourney','05  /  FOOTBALL','Run a tournament with friends.','https://pestourney.netlify.app/']]
     for(const [title,tag,desc,url] of list){
       const link=document.createElement('a')
       link.href=url;link.target='_blank';link.rel='noopener'
       link.innerHTML='<small>'+tag+'</small><strong>'+title+' ↗</strong>'+desc
       body.append(link)
     }
   }else if(name==='About'){
     body.innerHTML='<strong>Niranjan S Binu</strong>'
     document.querySelectorAll('#about .feature > div:first-child > p,#about details').forEach(n=>body.append(n.cloneNode(true)))
   }else terminal(body)
   constrain(space.clientWidth*.09+(tasks.size-1)*70,space.clientHeight*.09+(tasks.size-1)*38)
 }
 function openApp(name){
   if(name==='Music'){panels('player');close3.focus({preventScroll:true});return}
   panels()
   if(!tasks.has(name))create(name)
   tasks.get(name).show()
 }
 os.querySelectorAll('[data-app]').forEach(b=>b.onclick=()=>openApp(b.dataset.app))
 new ResizeObserver(()=>{if(!os.hidden)tasks.forEach(t=>t.resize())}).observe(space)
 launchPC.onclick=()=>{
   clock();os.hidden=false
   openApp('Projects')
   for(const child of home.children)if(child!==os&&child!==player)child.inert=true
 }
 new MutationObserver(()=>{
   if(os.hidden)for(const child of home.children)child.inert=false
 }).observe(os,{attributes:true,attributeFilter:['hidden']})
 leavePC.onclick=()=>exit3.click()
 monitorPC.onclick=()=>{os.hidden=true;panels()}
})()
