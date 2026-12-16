const T=THREE,s=new T.Scene,c=new T.OrthographicCamera(-5,5,5,-5,.1,100),r=new T.WebGLRenderer({alpha:true,antialias:true}),el=r.domElement;
function group(p,x=0,y=0,z=0){let a=new T.Group;p.add(a);a.position.set(x,y,z);return a}
const sphere=new T.SphereGeometry(1,32,22),cube=new T.BoxGeometry(),black=0x19171a,brown=0x301815,skin=0xbc7040,white=0xfff1d8,orange=0xff600c
function m(p,col,x,y,z,a,b,d,g=sphere){let o=new T.Mesh(g,new T.MeshStandardMaterial({color:col,roughness:.62}));o.position.set(x,y,z);o.scale.set(a,b,d);p.add(o);return o}
function box(...a){return m(...a,cube)}
function glow(o){o.material.emissive.copy(o.material.color);return o}
s.add(new T.HemisphereLight(0xfffaff,0xe6b594,1.65));let key=new T.DirectionalLight(0xffedd0,2.2);key.position.set(-4,6,5);s.add(key);let rim=new T.DirectionalLight(0xffac65,3);rim.position.set(4,3,-4);s.add(rim)
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
for(let i=0;i<57;i++){let bar=document.createElement('span');bar.style.height=(9+Math.abs(Math.sin(i*1.45)*Math.sin(i*.21))*90)+'%';bar.style.animationDelay=-i*.117+'s';wave.append(bar)}
let answer=false;ask.onclick=()=>{answer=!answer;quote.textContent=answer?'“Two tablets, or twice a day?”':'“The doctor said two.”';ask.textContent=answer?'Replay ↺':'What does Orma do?　→'}
amount.oninput=()=>{units.value=amount.value;verdict.textContent=amount.value>100?'Blocked — over limit':'Approved';verdict.style.color=amount.value>100?'#ff885e':'#cdf495'}
for(let [title,desc,href] of [['sysdesign.fyi','Interactive system design','https://sysdesign-fyi.vercel.app/'],['Clippx','Live stream clipping · built on OpenShorts','https://github.com/nirxnjxnCodeS/Clippx-tool'],['PES Tourney','Football league tracker','https://pestourney.netlify.app/']]){let a=document.createElement('a');a.href=href;a.innerHTML=title+'<small>'+desc+'　↗</small>';a.target='_blank';a.rel='noopener';more.append(a)}
