const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
let a=read('src/core.js')
let prog=a.slice(a.indexOf('function group'),a.indexOf('function glow'))+a.slice(a.indexOf('function glow'),a.indexOf('s.add(new T.HemisphereLight'))+read('src/rig.js')+read('src/environments.js')+read('src/blender3.js').replace('MESHES',read('assets/sculpt.json'))
let T=require('../assets/three.js');T.TextureLoader.prototype.load=()=>new T.Texture()
let fake=new Proxy(function(){},{get:()=>fake,apply:()=>fake})
let fn=new Function('T','document','r','projectLink','mode','px','W',prog+`
let objects=[],meshes=[],map=new Map()
function collect(o,parent){
 if(o.isLight)return
 let me=-1
 if(o.geometry){
 if(!map.has(o.geometry)){let g=o.geometry,at=g.attributes.position;map.set(g,meshes.length);meshes.push([Array.from(at.array,x=>+x.toFixed(5)),g.index?Array.from(g.index.array):Array.from({length:at.count},(_,i)=>i)])}
 me=map.get(o.geometry)
 }
 let idx=objects.length;objects.push([o.name||o.userData.id||o.type,parent,me,o.material?.color.getHexString(),o.position.toArray(),o.quaternion.toArray(),o.scale.toArray()])
 for(let sub of o.children)collect(sub,idx)
}
laptop.visible=false;actor.position.set(-.33,-.15,1.11);actor.rotation.y=2.79;actor.scale.setScalar(1.07);uniform.forEach(o=>o.material.color.set(0x413844));pose(3);actor.remove(laptop);chest.remove(pack3,...packStraps);collect(actor,-1);collect(loft,-1);collect(ridge,-1);return {objects,meshes}
`)
fs.writeFileSync('layout.json',JSON.stringify(fn(T,fake,{shadowMap:{}},{},1,0,1)))
