"""One local invocation for an entire demo batch."""
from pathlib import Path
import os,json,subprocess as sp,sys
from finish import finish
os.chdir(Path(__file__).parent)
names=sys.argv[1:] or list(json.loads(Path('jobs.json').read_text()))
for name in names:
    sp.run(['node','build.mjs',name],check=True)
    if not os.getenv('PREVIEW'):finish(name)
if not os.getenv('PREVIEW') and os.getenv('PETTERI_HOME'):
    sp.run([sys.executable,'petteri.py',*names],check=True)
