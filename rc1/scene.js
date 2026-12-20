import * as T from 'three'
import {OBJLoader} from 'three/addons/loaders/OBJLoader.js'
import {gsap} from 'gsap'
const {name,w,h,accent,bg,glow,brand,shots}=JOB
const food=name==='Veturin',drink=name==='Alcocentrum'
const ctx=document.querySelector('canvas').getContext('2d')
const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.1,60)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(800,800)
const group=new T.Group()
scene.add(group,new T.HemisphereLight(0xffefd7,0x92778d,1.35))
for(const [x,y,z,color] of [[4,6,3,0xffebcc],[-4,3,-3,0xffffff]]){
 const light=new T.DirectionalLight(color,2.1)
 light.position.set(x,y,z);scene.add(light)
}
function mesh(g,color,y,x=0,z=0,roughness=.38){
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness}))
 m.position.set(x,y,z);group.add(m);return m
}
const disk=(r,d,c,y)=>mesh(new T.CylinderGeometry(r,r,d,64),c,y)
const sphere=(r,c,y,x,z)=>mesh(new T.SphereGeometry(r,32,20),c,y,x,z)
let seed=31
const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const falls=[]
function drop(m,time){falls.push([m,m.position.y,time]);return m}
let bottle
if(food){
 sphere(1.34,0xe88921,-.74,0,0).scale.y=.25
 const patty=drop(disk(1.32,.37,0x682609,-.39),1.2)
 const attr=patty.geometry.attributes.position
 for(let i=0;i<attr.count;i++)attr.setY(i,attr.getY(i)+.08*(rnd()-.5))
 drop(mesh(new T.BoxGeometry(2.16,.09,2.16),0xffb400,-.15),1.9).rotation.y=.6
 drop(disk(1.28,.19,0xe62b10,.01),2.6)
 for(let i=0;i<20;i++)drop(sphere(.32,0x75b520,.18,1.11*Math.sin(i),1.11*Math.cos(i)),3.1).scale.y=.36
 drop(sphere(1.36,0xe88115,.43,0,0),4).scale.y=.53
 for(let i=0;i<72;i++){
  const a=rnd()*6.28,r=Math.sqrt(rnd())*1.23
  const s=drop(sphere(.052,0xffe6a3,.453+.72*Math.sqrt(1-(r/1.36)**2),r*Math.sin(a),r*Math.cos(a)),4)
  s.scale.set(.55,.36,1.15);s.rotation.y=a
 }
 for(let i=0;i<13;i++){
  const fry=drop(mesh(new T.BoxGeometry(.13,1.25,.13),0xffbc28,.25,1.33+rnd()*.65,-.45+rnd()*.38),6+i*.055)
  fry.rotation.z=rnd()-.65
 }
 drop(mesh(new T.CylinderGeometry(.42,.31,1,32),0xd42812,-.47,1.63,-.28),5.9)
 drop(mesh(new T.CylinderGeometry(.43,.32,1.62,32),0xfdf1d5,-.17,-1.62,-.52),6)
 drop(mesh(new T.CylinderGeometry(.032,.032,.8),0xe22314,.88,-1.62,-.52),6)
}else if(drink){
 bottle=mesh(new T.LatheGeometry([[0,-1.86],[.63,-1.86],[.72,-1.77],[.72,.69],[.68,.87],[.31,1.21],[.24,1.38],[.24,1.95],[0,1.95]].map(p=>new T.Vector2(...p)),80),0x00614b,0,0,0,.13)
 disk(.265,.4,0xcba363,1.84)
 disk(.254,.04,0xffdc90,1.49)
 disk(.726,1.37,0xffedc5,-.48)
 const c=document.createElement('canvas');c.width=1024;c.height=512
 const pen=c.getContext('2d');pen.fillStyle='#15312a';pen.textAlign='center'
 pen.font='bold 124px Georgia';pen.fillText('NORD',512,242)
 pen.font='bold 32px sans-serif';pen.fillText('B O T A N I C A L',512,332)
 const label=disk(.73,1.37,0xffffff,-.48)
 label.material.map=new T.CanvasTexture(c);label.material.transparent=true;label.rotation.y=Math.PI
 for(let i=0;i<55;i++){
  const a=rnd()*6.28
  sphere(.009+rnd()*.024,0xabeadf,rnd()*.39+.27,.724*Math.sin(a),.724*Math.cos(a))
 }
}else{
 disk(1.5,.51,0x14192a,0)
 disk(1.44,.02,0x43fada,.26)
 disk(1.37,.02,0x0b1434,.28)
 const c=document.createElement('canvas');c.width=c.height=512
 const pen=c.getContext('2d');pen.fillStyle='#ffffff';pen.font='italic 900 238px sans-serif';pen.textAlign='center';pen.fillText('91',256,334)
 const number=mesh(new T.PlaneGeometry(2.6,2.6),0xffffff,.3)
 number.rotation.x=-Math.PI/2;number.material.map=new T.CanvasTexture(c);number.material.transparent=true
}
if(PRODUCT){
 const model=new OBJLoader().parse(PRODUCT)
 const box=new T.Box3().setFromObject(model)
 const extent=box.getSize(new T.Vector3())
 const scale=3/Math.max(extent.x,extent.y,extent.z)
 model.position.copy(box.getCenter(new T.Vector3())).multiplyScalar(-scale)
 model.scale.setScalar(scale)
 model.traverse(o=>{if(o.isMesh)o.material=new T.MeshStandardMaterial({color:accent,roughness:.27,metalness:.48})})
 group.clear()
 group.add(model)
}
function frame(t){
 const [start,title,sub]=shots.filter(s=>s[0]<=t).at(-1)
 const p=Math.min(1,(t-start)*2.1),ease=1-(1-p)**3
 const x=w/2,y=h*.425,U=Math.min(w,h)
 const grad=ctx.createRadialGradient(x,y,0,x,y,h*.71)
 grad.addColorStop(0,glow);grad.addColorStop(1,bg)
 ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
 ctx.save();ctx.translate(x,y)
 ctx.strokeStyle=accent+'33';ctx.lineWidth=2
 for(let i=0;i<3;i++){
  ctx.beginPath();ctx.arc(0,0,U*(.267+i*.025),t*.36+i,t*.36+i+4.4);ctx.stroke()
 }
 ctx.fillStyle='#00000055';ctx.beginPath();ctx.ellipse(0,h*.228,U*.218,18,0,0,7);ctx.fill()
 for(const [m,base,delay] of falls){
  const u=t-delay
  m.position.y=base+(u<0?5:u<.6?5*(1-(u/.6)**2):.28*Math.abs(Math.sin((u-.6)*12))*Math.exp(-5*(u-.6)))
 }
 if(drink)bottle.material.color.set(t>=6&&t<10?0xd7750e:0x00614b)
 group.rotation.y=drink?.55*Math.sin(t*1.12):food?.48*Math.sin(t*.89):.22*Math.sin(t)
 group.rotation.x=drink?.06:food?.2+.12*Math.sin(t):1.06+.35*Math.sin(t*1.4)
 camera.position.z=(drink?7.8:food&&t>5?7.7:6.7)+.33*Math.cos(t*1.6)
 renderer.render(scene,camera)
 const size=drink?U*.94:U*.64
 ctx.drawImage(renderer.domElement,-size/2,-size/2,size,size)
 ctx.restore()
 function text(str,Y,size,color,font='DejaVu Sans'){
  ctx.font='bold '+size+'px '+font
  ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText(str,x,Y,w*.89)
 }
 text(brand,h*.078,34,accent)
 text(title,h*.778+42*(1-ease),title==='10 €'?148:102,'#fff8e9',drink?'Georgia':'DejaVu Sans')
 text(sub,h*.878,39,accent)
 text(food?'KAMPANJADEMO':drink?'KUVITTEELLINEN TUOTESARJA   /   DEMO':'FANTASY   /   KUVITTEELLINEN SIIRTO',h*.952,21,'#ffffffaa')
 ctx.fillStyle=accent;ctx.fillRect(0,h-8,w*t/15,8)
}
const clock={get time(){return 0},set time(v){frame(v)}}
window.__timelines={vidi:gsap.timeline({paused:true}).to(clock,{time:15,duration:15,ease:'none'})}
frame(0)
