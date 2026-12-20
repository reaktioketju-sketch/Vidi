import fs from 'node:fs'
import {buildSync} from 'esbuild'
import {execFileSync} from 'node:child_process'
import puppeteer from 'puppeteer-core'
const [name,format]=process.argv.slice(2)
const job=JSON.parse(fs.readFileSync('jobs.json'))[name]
if(!job?.shots || !/^[A-Za-z0-9_-]+$/.test(name))throw Error('Unknown job')
const [w,h]={square:[1080,1080],wide:[1920,1080],vertical:[1080,1920]}[format||job.format]
const dir=(process.env.PREVIEW?'build/previews/':'build/')+name
fs.mkdirSync(dir,{recursive:true})
if(!Array.isArray(job.shots)||job.shots[0]?.[0]!==0||
 job.shots.some(([time,title,sub],i)=>!Number.isInteger(time)||time>=15||
 time<=(job.shots[i-1]?.[0]??-1)||![title,sub].every(s=>typeof s==='string'&&s.trim()&&s.length<=42&&!/\b(TBD|TODO|XXX)\b/i.test(s))))throw Error('Invalid shot or placeholder')
const config={...job,name,w,h,format:format||job.format}
const product=process.env.VIDI_OBJ?fs.readFileSync(process.env.VIDI_OBJ,'utf8'):''
fs.writeFileSync(dir+'/job.json',JSON.stringify(config))
buildSync({entryPoints:['scene.js'],bundle:true,minify:true,define:{PRODUCT:JSON.stringify(product),JOB:JSON.stringify(config)},outfile:dir+'/film.js'})
fs.writeFileSync(dir+'/index.html',`<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0}body{overflow:hidden}</style></head><body>
<div id="vidi" data-composition-id="vidi" data-start="0" data-duration="15" data-width="${w}" data-height="${h}">
<canvas width="${w}" height="${h}"></canvas></div><script src="film.js"></script></body></html>`)
const executablePath=process.env.HYPERFRAMES_BROWSER_PATH
const b=await puppeteer.launch({executablePath,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...(process.env.VIDI_CONTAINER?['--no-sandbox']:[])]})
try{
 const page=await b.newPage()
 page.on('pageerror',console.error)
 await page.setViewport({width:w,height:h})

 await page.goto('file://'+process.cwd()+'/'+dir+'/index.html')
 for(const [t] of job.shots){
  await page.evaluate(t=>{window.__timelines.vidi.seek(t+.8,false)},t)
  await page.screenshot({path:dir+'/'+t+'.jpg'})
 }
}finally{await b.close()}
if(!process.env.PREVIEW)execFileSync(process.env.HF||'node_modules/.bin/hyperframes',['render',dir,'--fps','24','-w','1','--no-browser-gpu','-o',dir+'/silent.mp4'],{stdio:'inherit',env:{...process.env,HYPERFRAMES_NO_TELEMETRY:'1'}})
