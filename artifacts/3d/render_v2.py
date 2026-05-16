import bpy
import os
import tempfile

bpy.context.scene.render.engine = 'CYCLES'
bpy.context.scene.cycles.device = 'CPU'
bpy.context.scene.cycles.samples = 64

bpy.context.scene.camera.data.clip_end = 100

try:
    bpy.ops.render.render(write_still=False)
except Exception as e:
    print(f"Render error: {e}")

with tempfile.NamedTemporaryFile(suffix='.png', delete=False) as f:
    tmp_path = f.name

bpy.context.scene.render.filepath = tmp_path
bpy.context.scene.render.image_settings.file_format = 'PNG'

try:
    bpy.ops.render.render(write_still=True)
    print(f"Rendered to {tmp_path}")
    
    import shutil
    final_path = os.path.expanduser("~/blender_render_v2.png")
    shutil.copy(tmp_path, final_path)
    print(f"Saved to {final_path}")
except Exception as e:
    print(f"Error: {e}")