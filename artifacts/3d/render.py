import bpy
import os

# Render
bpy.ops.render.render(write_still=False)

# Get the render result
render_result = bpy.data.images.get("Render Result")
if render_result:
    filepath = os.path.expanduser("~/blender_render.png")
    render_result.filepath_raw = filepath
    render_result.file_format = 'PNG'
    render_result.save()
    print(f"Saved to {filepath}")
else:
    print("No render result found")