import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validate} from '../scripts/validate.mjs';
const read=(t='food')=>JSON.parse(readFileSync('examples/'+t+'-rc1.json'));
for(const t of ['food','commerce','sports'])test(t+' valid',()=>assert.doesNotThrow(()=>validate(read(t))));
for(const [label,mutate] of [
 ['traversal',p=>p.media.path='../private/secret.png'],
 ['remote',p=>p.media.path='https://example.com/image.jpg'],
 ['missing',p=>p.media.path='demo/missing.png'],
 ['bad contrast',p=>p.brand.text=p.brand.background],
 ['long copy',p=>p.headline='x'.repeat(43)],
 ['bad duration',p=>p.duration=7],
 ['overlapping captions',p=>p.captions=[{start:0,end:3,text:'one'},{start:2,end:4,text:'two'}]]
])test(label,()=>{const p=read();mutate(p);assert.throws(()=>validate(p))});
