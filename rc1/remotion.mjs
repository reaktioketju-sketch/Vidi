import fs from 'node:fs'
import {validate} from '../scripts/validate.mjs'
const name=process.argv[2]
const template=new Map([['Trade','sports'],['Veturin','food'],['Alcocentrum','commerce']]).get(name)
if(!template)throw Error('Unknown template')
const src='build/'+name+'/'
const j=JSON.parse(fs.readFileSync(src+'job.json'))
fs.mkdirSync('../public/jobs',{recursive:true})
const path='jobs/vidi-'+name+'.mp4'
fs.copyFileSync(src+name+'.mp4','../public/'+path)
const p={template,brand:{name:j.brand.split(' ').filter(Boolean).join(' '),background:j.bg,accent:j.accent,text:'#ffffff'},
 headline:j.shots[0][1],detail:j.shots[0][2],cta:j.shots.at(-1)[1],
 duration:15,fit:'contain',media:{kind:'video',path},captions:[]}
validate(p,'../public')
fs.writeFileSync(src+'remotion.json',JSON.stringify(p,null,2))
