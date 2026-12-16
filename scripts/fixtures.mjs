import {mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
mkdirSync('public/generated',{recursive:true});
const run=(a)=>execFileSync('ffmpeg',['-v','error','-y',...a],{stdio:'inherit'});
run(['-loop','1','-i','public/demo/sports.svg','-vf','scale=1000:800,format=yuv420p','-t','6','-r','30','-c:v','libx264','-threads','2','public/generated/sports.mp4']);
run(['-f','lavfi','-i','sine=frequency=220:sample_rate=48000:duration=6','-af','volume=0.035,afade=t=in:d=0.5,afade=t=out:st=5:d=1','public/generated/test-tone.wav']);
