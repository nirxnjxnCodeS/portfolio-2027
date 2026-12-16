const fs=require('node:fs')
const read=file=>fs.readFileSync(file,'utf8')
const base64=file=>fs.readFileSync('assets/'+file).toString('base64')
const parts=['core','motion','rig','environments','blender3','acting','controls','desktop']
const js=parts.map(file=>read('src/'+file+'.js')).join('\n')+'\ninitialized=true;'
const app=js.replace(/\bMESHES\b/,()=>read('assets/sculpt.json'))
.replace(/\bSONGS\b/,()=>read('assets/tracks.json'))
.replace('base64,RAIN',()=> 'base64,'+base64('sky1.png'))
new Function(app)
const css=read('src/style.css').replace('@@manrope.woff2@@',()=>base64('manrope.woff2'))
.replace('base64,MOUNTAIN',()=> 'base64,'+base64('sky2.png'))
const tokens={'trek.jpg':base64('trek.jpg'),CSS:css,THREE:read('assets/three.js'),APP:app}
const html=read('src/index.html').replace(/@@([\w.]+)@@/g,(_,key)=>tokens[key])
if(/@@|base64,(RAIN|MOUNTAIN)|open\.spotify\.com\/playlist/.test(html))throw Error('Check embedded assets')
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/index.html',html)
