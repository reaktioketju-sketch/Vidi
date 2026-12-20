"""blender --background product.blend --python blender.py -- /absolute/path/product.obj"""
import bpy,sys
from pathlib import Path
out=Path(sys.argv[sys.argv.index('--')+1]).resolve()
if out.suffix!='.obj' or out.exists():raise ValueError('Provide a new OBJ path')
out.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.obj_export(filepath=str(out),export_materials=False,export_triangulated_mesh=True)
