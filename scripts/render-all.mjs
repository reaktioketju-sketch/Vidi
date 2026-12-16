import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
mkdirSync('out',{recursive:true});
const props=process.argv[2]||'examples/food-promo.json';
for(const [id,name,w,h] of [['Promo','square',1080,1080],['PromoVertical','vertical',1080,1920],['PromoWide','wide',1920,1080]]){
 const file='out/'+name+'.mp4';
 execFileSync(process.platform==='win32'?'npx.cmd':'npx',['remotion','render','src/index.tsx',id,file,'--props='+props],{stdio:'inherit'});
 execFileSync(process.execPath,['scripts/verify.mjs',file,String(w),String(h)],{stdio:'inherit'});
}
