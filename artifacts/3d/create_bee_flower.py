import bpy
import math

# Delete all existing objects first
for obj in list(bpy.data.objects):
    bpy.data.objects.remove(obj)
for mat in list(bpy.data.materials):
    bpy.data.materials.remove(mat)

# ========== FLOWER ==========
# Center (pistil)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.3, location=(0, 0, 0))
center = bpy.context.active_object
center.name = "Flower_Center"
mat_yellow = bpy.data.materials.new(name="Flower_Yellow")
mat_yellow.use_nodes = True
bsdf = mat_yellow.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (1, 0.8, 0, 1)  # Yellow
center.data.materials.append(mat_yellow)

# Petals
for i in range(6):
    angle = i * math.pi * 2 / 6
    x = math.cos(angle) * 0.5
    y = math.sin(angle) * 0.5
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.25, location=(x, y, 0.1))
    petal = bpy.context.active_object
    petal.name = f"Petal_{i}"
    petal.scale = (1, 0.4, 0.1)
    mat_pink = bpy.data.materials.new(name=f"Petal_Mat_{i}")
    mat_pink.use_nodes = True
    bsdf = mat_pink.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (1, 0.4, 0.6, 1)  # Pink
    bsdf.inputs["Roughness"].default_value = 0.3
    petal.data.materials.append(mat_pink)

# Stem
bpy.ops.mesh.primitive_cylinder_add(radius=0.05, depth=1.5, location=(0, 0, -0.75))
stem = bpy.context.active_object
stem.name = "Stem"
mat_green = bpy.data.materials.new(name="Stem_Green")
mat_green.use_nodes = True
bsdf = mat_green.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.1, 0.6, 0.1, 1)  # Green
stem.data.materials.append(mat_green)

# ========== BEE ==========
# Body
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.2, location=(1.5, 0, 0.5))
body = bpy.context.active_object
body.name = "Bee_Body"
body.scale = (1.5, 1, 0.8)
mat_body = bpy.data.materials.new(name="Bee_Yellow")
mat_body.use_nodes = True
bsdf = mat_body.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (1, 0.8, 0, 1)  # Yellow
body.data.materials.append(mat_body)

# Stripes (black bands)
mat_black = bpy.data.materials.new(name="Bee_Black")
mat_black.use_nodes = True
bsdf = mat_black.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.1, 0.1, 0.1, 1)  # Black

bpy.ops.mesh.primitive_cylinder_add(radius=0.18, depth=0.15, location=(1.45, 0, 0.5))
stripe1 = bpy.context.active_object
stripe1.name = "Stripe_1"
stripe1.data.materials.append(mat_black)

bpy.ops.mesh.primitive_cylinder_add(radius=0.18, depth=0.15, location=(1.55, 0, 0.5))
stripe2 = bpy.context.active_object
stripe2.name = "Stripe_2"
stripe2.data.materials.append(mat_black)

# Wings (simple transparent)
mat_glass = bpy.data.materials.new(name="Wing_Glass")
mat_glass.use_nodes = True
mat_glass.blend_method = 'BLEND'
bsdf = mat_glass.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.85, 0.9, 1, 0.4)
bsdf.inputs["Alpha"].default_value = 0.4
bsdf.inputs["Roughness"].default_value = 0.05
bsdf.inputs["Metallic"].default_value = 0.0

bpy.ops.mesh.primitive_plane_add(size=0.3, location=(1.5, 0.2, 0.6))
wing1 = bpy.context.active_object
wing1.name = "Wing_Top"
wing1.scale = (1, 0.5, 1)
wing1.rotation_euler = (0.2, 0, 0.3)
wing1.data.materials.append(mat_glass)

bpy.ops.mesh.primitive_plane_add(size=0.25, location=(1.5, -0.15, 0.55))
wing2 = bpy.context.active_object
wing2.name = "Wing_Bottom"
wing2.scale = (1, 0.5, 1)
wing2.rotation_euler = (-0.1, 0, -0.2)
wing2.data.materials.append(mat_glass)

# Eyes (tiny black spheres)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.04, location=(1.65, 0.08, 0.55))
eye1 = bpy.context.active_object
eye1.name = "Bee_Eye_R"
eye1.data.materials.append(mat_black)

bpy.ops.mesh.primitive_uv_sphere_add(radius=0.04, location=(1.65, -0.08, 0.55))
eye2 = bpy.context.active_object
eye2.name = "Bee_Eye_L"
eye2.data.materials.append(mat_black)

# Add Camera
bpy.ops.object.camera_add(location=(3, -3, 2))
cam = bpy.context.active_object
cam.name = "Camera"
cam.rotation_euler = (1.2, 0, 0.8)
bpy.context.scene.camera = cam

# Add lights
bpy.ops.object.light_add(type='SUN', location=(3, 3, 5))
sun = bpy.context.active_object
sun.name = "Sun_Light"
sun.data.energy = 3

bpy.ops.object.light_add(type='POINT', location=(0, -2, 2))
point = bpy.context.active_object
point.name = "Fill_Light"
point.data.energy = 200
point.data.color = (1, 0.95, 0.9)

print("Bee and Flower created successfully!")