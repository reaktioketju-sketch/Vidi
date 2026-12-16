import {execFileSync} from 'node:child_process';
const [file,w,h,duration=15]=process.argv.slice(2);
if(!file||!w||!h) throw Error('Usage: verify.mjs FILE WIDTH HEIGHT');
const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',file],{encoding:'utf8'}));
const v=info.streams.find(s=>s.codec_type==='video');
if(!v||v.width!==Number(w)||v.height!==Number(h)||Math.abs(Number(info.format.duration)-Number(duration))>0.2) throw Error('Video dimensions or duration mismatch');
if(v.codec_name!=='h264') throw Error('Expected H.264');
console.log('PASS',file,v.width,v.height,info.format.duration);
