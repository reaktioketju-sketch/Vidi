"""Use the user's local PETTERI 25 distribution. Never copy the private archive."""
import asyncio,json,sys,os,re
from pathlib import Path
from finish import verify
sys.path.insert(0,str(Path(os.environ['PETTERI_HOME']).resolve()/'core'))
import core,core25,quality

def inspect(name):
    folder=Path('build')/name
    job=core.load(folder/'job.json')
    report=verify(folder/(name+'.mp4'),job)
    if report!=core.load(folder/'qa.json'):
        raise ValueError('Stale QA')
    script='\n'.join([job['brand']]+[s for _,a,b in job['shots'] for s in (a,b)])
    notes=core25.check(script,'kieli')
    if re.search(r'\b(TODO|TBD|FIXME|XXX)\b',script,re.I) or notes:
        raise ValueError(('Review script',notes))
    return report

async def run(names):
    if not names or len(set(names))!=len(names): raise ValueError('Distinct jobs required')
    state=core.start('VIDI 1.0 RC1',names)
    for i,name in enumerate(names,1):
        if not re.fullmatch('[a-zA-Z0-9_-]+',name):raise ValueError(name)
        core.task(state,name,[])
        core.transition(state,name,'running')
        agent=core25.Agent(name='VIDI-'+name,model=core25.Local(lambda:inspect(name)))
        result=await core25.Runner.run(agent,input='QA',max_turns=1)
        if result.context_wrapper.usage.total_tokens or json.loads(result.final_output)['name']!=name:
            raise RuntimeError('Unexpected local result')
        for file in ['job.json','qa.json',name+'.mp4']:
            core.attach(state,str(i),Path('build')/name/file)
        core.transition(state,name,'done')
    core.save(Path('build/checkpoint.json'),state)
    core.save(Path('build/review.json'),quality.packet(state,'VIDI'))
    gate=quality.quality_gate(state,'VIDI',{})
    if gate['automatic_release'] or gate['eligible_for_human_review']:raise RuntimeError('Review bypass')
    print('Local QA complete. Independent review pending.',gate)
if __name__=='__main__':asyncio.run(run(sys.argv[1:]))
