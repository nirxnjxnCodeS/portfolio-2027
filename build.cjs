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

// Publish only the website. Keep standalone and Blender exports separate.
const dir='dist/site/'
fs.mkdirSync(dir,{recursive:true})
for(const file of ['manrope.woff2','trek.jpg','sky1.png','sky2.png','three.js','license','ofl'])
 fs.copyFileSync('assets/'+file,dir+file)
const webCSS=read('src/style.css')
 .replace('data:font/woff2;base64,@@manrope.woff2@@','manrope.woff2')
 .replace('data:image/png;base64,MOUNTAIN','sky2.png')
const webJS=app.replace(/data:image\/png;base64,[A-Za-z0-9+/=]{10000,}/,'sky1.png')
const webHTML=read('src/index.html')
 .replaceAll('data:image/jpeg;base64,@@trek.jpg@@','trek.jpg')
 .replace('<style>@@CSS@@</style>','<link rel="stylesheet" href="style.css">')
 .replace('<script>@@THREE@@</script><script>@@APP@@</script>','<script src="three.js"></script><script src="app.js"></script>')
if(/@@|base64,(RAIN|MOUNTAIN)/.test(webHTML+webCSS+webJS))throw Error('Unresolved production asset')
new Function(webJS)
for(const [name,data] of Object.entries({'index.html':webHTML,'app.js':webJS,'style.css':webCSS,'.nojekyll':''}))
 fs.writeFileSync(dir+name,data)
