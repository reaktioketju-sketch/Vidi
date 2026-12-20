"""Re-render only the edited shot, preserving the original in its own directory."""
import os,sys,subprocess as sp,json,shutil,tempfile
from pathlib import Path
from finish import finish

def patch(name,index,title,sub):
    jobs=json.loads(Path('jobs.json').read_text())
    job=jobs[name]
    folder=Path('build')/name
    old=json.loads((folder/'job.json').read_text())
    if any(old[k]!=v for k,v in job.items()):raise ValueError('Job differs from built version')
    shots=job['shots']
    if not 0<=index<len(shots):raise ValueError(index)
    start=shots[index][0]
    end=shots[index+1][0] if index+1<len(shots) else 15
    shots[index]=[start,title,sub]
    with tempfile.TemporaryDirectory(dir='build') as temp:
        tmp=Path(temp).resolve()
        for f in ('scene.js','build.mjs'):shutil.copy(f,tmp)
        (tmp/'jobs.json').write_text(json.dumps(jobs))
        env=dict(os.environ,HYPERFRAMES_NO_TELEMETRY='1',PREVIEW='1')
        sp.run(['node','build.mjs',name,old['format']],cwd=tmp,env=env,check=True)
        project=tmp/'build/previews'/name
        sp.run([Path(os.getenv('HF','node_modules/.bin/hyperframes')).resolve(),'render',project,
                '--start',str(start),'--end',str(end),'--fps','24','-w','1','-o',tmp/'clip.mp4'],env=env,check=True)
        parts=[]
        if start:parts.append(f'[0:v]trim=end_frame={start*24}')
        parts.append(f'[1:v]trim=end_frame={(end-start)*24}')
        if end<15:parts.append(f'[0:v]trim=start_frame={end*24}')
        filters=';'.join(f'{part},setpts=PTS-STARTPTS[x{i}]' for i,part in enumerate(parts))
        filters+=';'+''.join(f'[x{i}]' for i in range(len(parts)))+f'concat=n={len(parts)}:v=1:a=0'
        sp.run(['ffmpeg','-loglevel','error','-i',folder/'silent.mp4','-i',tmp/'clip.mp4',
                '-filter_complex',filters,'-c:v','libx264','-preset','veryfast','-crf','16',project/'silent.mp4'],check=True)
        shutil.move(project,tmp/folder)
        project=tmp/folder
        cwd=Path.cwd()
        try:
            os.chdir(tmp)
            finish(name)
        finally:os.chdir(cwd)
        target=folder.with_name(name+'-edit')
        if target.exists():raise FileExistsError(target)
        shutil.move(project,target)
if __name__=='__main__':patch(sys.argv[1],int(sys.argv[2]),*sys.argv[3:])
