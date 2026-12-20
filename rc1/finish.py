"""Mux original synthesized audio and verify the actual delivery file."""
import json,sys,subprocess as sp,hashlib
from pathlib import Path
import numpy as np

def score(notes):
    sr=48000
    t=np.arange(sr*15)/sr
    x=t%.5
    k=(t*2).astype(int)
    f=np.array(notes)[k//2%4]
    phase=2*np.pi*f*x
    chord=np.sin(phase)+.44*np.sin(1.5*phase)+.25*np.sin(3*phase)
    kick=np.sin(2*np.pi*(44*x+2.7*(1-np.exp(-34*x))))*np.exp(-14*x)
    noise=np.random.default_rng(42).normal(size=t.size)
    beat=.17*chord*np.exp(-4*x)+.22*kick*(k%2==0)+.057*noise*np.exp(-34*x)*(k%2)
    return (beat*np.minimum(1,x*250)*np.minimum(1,(15-t)*2)).astype('<f4').tobytes()

def verify(path,job):
    info=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',path]))
    v,a=info['streams']
    if (v['codec_name'],v['width'],v['height'],v['r_frame_rate'],int(v['nb_frames']),a['codec_name'])!=('h264',job['w'],job['h'],'24/1',360,'aac'):
        raise ValueError('Stream mismatch')
    for s in (v,a):
        if abs(float(s['duration'])-15)>.05:raise ValueError('Duration mismatch')
    def decode(*args):
        return sp.check_output(['ffmpeg','-v','error','-xerror','-i',path,*args,'-'])
    frames=np.frombuffer(decode('-vf','scale=120:120','-pix_fmt','gray','-f','rawvideo'),np.uint8).reshape(360,120,120).astype(float)
    rms=float(np.mean(np.frombuffer(decode('-f','f32le'),'<f4')**2)**.5)
    movement=[round(float(abs(frames[i+24,15:80]-frames[i,15:80]).mean()),3) for i in range(0,336,24)]
    if min(movement)<.08 or frames.std((1,2)).min()<6 or not .01<rms<.4:
        raise ValueError((movement,rms))
    return dict(name=job['name'],size=[v['width'],v['height']],frames=360,fps=24,audio_rms=rms,
                movement=movement,sha256=hashlib.sha256(path.read_bytes()).hexdigest(),approved=False)

def finish(name):
    folder=Path('build')/name
    job=json.loads((folder/'job.json').read_text())
    path=folder/(name+'.mp4')
    sp.run(['ffmpeg','-v','error','-y','-i',folder/'silent.mp4','-f','f32le','-ar','48000','-ac','1','-i','-',
            '-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',path],
           input=score(job['notes']),check=True)
    report=verify(path,job)
    (folder/'qa.json').write_text(json.dumps(report,indent=2))
    print(report)
if __name__=='__main__':finish(sys.argv[1])
