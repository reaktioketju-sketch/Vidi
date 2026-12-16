import {existsSync, realpathSync} from 'node:fs';
import {resolve, sep} from 'node:path';
const fail=m=>{throw new Error(m)};
const copy=(v,n,max)=>{if(typeof v!=='string'||!v.trim()||v.length>max||/[\x00-\x1f]/.test(v))fail(n+' invalid')};
const color=(v)=>{if(!/^#[0-9a-f]{6}$/i.test(v))fail('Invalid color')};
const luminance=c=>{const a=c.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722};
const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
function asset(p,ext,root){
 if(typeof p!=='string'||!/^([a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+$/.test(p)||!ext.test(p))fail('Invalid local asset path');
 const full=resolve(root,p);if(!existsSync(full)||!realpathSync(full).startsWith(realpathSync(root)+sep))fail('Asset missing or outside public directory: '+p);
}
export function validate(p,root='public'){
 if(!p||!['food','commerce','sports'].includes(p.template)||![6,15,30].includes(p.duration)||!['contain','cover'].includes(p.fit))fail('Invalid campaign options');
 if(!p.brand||!p.media)fail('Brand and media required');
 const b=p.brand;copy(b.name,'brand name',32);copy(p.headline,'headline',42);copy(p.detail,'detail',90);copy(p.cta,'CTA',30);
 for(const key of ['background','accent','text'])color(b[key]);
 if(contrast(b.text,b.background)<4.5||contrast(b.accent,b.background)<4.5)fail('Insufficient text contrast');
 if(!['image','video'].includes(p.media.kind))fail('Invalid media kind');
 asset(p.media.path,p.media.kind==='image'?/\.(png|jpe?g|webp|svg)$/i:/\.(mp4|webm)$/i,root);
 if(b.logo)asset(b.logo,/\.(png|jpe?g|webp|svg)$/i,root);
 if(p.audio)asset(p.audio,/\.(mp3|wav|m4a|ogg)$/i,root);
 if(p.captions!==undefined){if(!Array.isArray(p.captions))fail('Captions must be array');let last=0;for(const c of p.captions){copy(c.text,'caption',90);if(!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<last||c.end<=c.start||c.end>p.duration)fail('Invalid caption timing');last=c.end}}
 return p;
}
