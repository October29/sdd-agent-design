import bpy
import math

# Delete all existing objects first
for obj in list(bpy.data.objects):
    bpy.data.objects.remove(obj)
for mat in list(bpy.data.materials):
    bpy.data.materials.remove(mat)

bpy.ops.object.camera_add(location=(4, -4, 3))
cam = bpy.context.active_object
cam.name = "Camera"
cam.rotation_euler = (1.1, 0, 0.7)
bpy.context.scene.camera = cam

# ========== FLOWER ==========
# Main flower base
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.4, location=(0, 0, 0))
center = bpy.context.active_object
center.name = "Flower_Center"
mat_center = bpy.data.materials.new(name="Flower_Center")
mat_center.use_nodes = True
bsdf = mat_center.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.95, 0.75, 0.1, 1)
bsdf.inputs["Roughness"].default_value = 0.6
center.data.materials.append(mat_center)

# Inner petals (darker pink)
for i in range(8):
    angle = i * math.pi * 2 / 8
    x = math.cos(angle) * 0.35
    y = math.sin(angle) * 0.35
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.2, location=(x, y, 0.05))
    petal = bpy.context.active_object
    petal.name = f"Petal_Inner_{i}"
    petal.scale = (0.8, 0.35, 0.15)
    mat_pink_dark = bpy.data.materials.new(name=f"Petal_Inner_Mat_{i}")
    mat_pink_dark.use_nodes = True
    bsdf = mat_pink_dark.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.85, 0.25, 0.45, 1)
    bsdf.inputs["Roughness"].default_value = 0.4
    petal.data.materials.append(mat_pink_dark)

# Outer petals (lighter pink)
for i in range(8):
    angle = i * math.pi * 2 / 8 + math.pi/8
    x = math.cos(angle) * 0.55
    y = math.sin(angle) * 0.55
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.25, location=(x, y, 0.0))
    petal = bpy.context.active_object
    petal.name = f"Petal_Outer_{i}"
    petal.scale = (1, 0.4, 0.12)
    mat_pink_light = bpy.data.materials.new(name=f"Petal_Outer_Mat_{i}")
    mat_pink_light.use_nodes = True
    bsdf = mat_pink_light.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (1, 0.6, 0.75, 1)
    bsdf.inputs["Roughness"].default_value = 0.35
    petal.data.materials.append(mat_pink_light)

# Stem
bpy.ops.mesh.primitive_cylinder_add(radius=0.06, depth=2.0, location=(0, 0, -1.0))
stem = bpy.context.active_object
stem.name = "Stem"
mat_stem = bpy.data.materials.new(name="Stem_Mat")
mat_stem.use_nodes = True
bsdf = mat_stem.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.15, 0.55, 0.15, 1)
bsdf.inputs["Roughness"].default_value = 0.7
stem.data.materials.append(mat_stem)

# Leaves
for side in [-1, 1]:
    bpy.ops.mesh.primitive_plane_add(size=0.5, location=(0.3 * side, 0, -0.6))
    leaf = bpy.context.active_object
    leaf.name = f"Leaf_{side}"
    leaf.scale = (1.2, 0.4, 1)
    leaf.rotation_euler = (0, side * 0.5, side * 0.3)
    mat_leaf = bpy.data.materials.new(name=f"Leaf_Mat_{side}")
    mat_leaf.use_nodes = True
    bsdf = mat_leaf.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.2, 0.65, 0.15, 1)
    bsdf.inputs["Roughness"].default_value = 0.6
    leaf.data.materials.append(mat_leaf)

# ========== BEE ==========
# Main body (ovoid)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.22, location=(1.5, 0, 0.4))
body = bpy.context.active_object
body.name = "Bee_Body"
body.scale = (1.3, 0.9, 1.0)
bpy.ops.object.transform_apply(scale=True)
mat_body = bpy.data.materials.new(name="Bee_Body_Mat")
mat_body.use_nodes = True
bsdf = mat_body.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (1, 0.85, 0.1, 1)  # Golden yellow
bsdf.inputs["Roughness"].default_value = 0.3
body.data.materials.append(mat_body)

# Stripes
mat_stripe = bpy.data.materials.new(name="Stripe_Mat")
mat_stripe.use_nodes = True
bsdf = mat_stripe.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.1, 0.1, 0.1, 1)  # Black

for i, z_pos in [(-0.08, 1.42), (0.0, 1.5), (0.08, 1.58)]:
    bpy.ops.mesh.primitive_torus_add(major_radius=0.18, minor_radius=0.06, location=(z_pos, 0, 0.4))
    stripe = bpy.context.active_object
    stripe.name = f"Stripe_{i}"
    stripe.scale = (1, 0.8, 1)
    stripe.data.materials.append(mat_stripe)

# Head
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.12, location=(1.72, 0, 0.4))
head = bpy.context.active_object
head.name = "Bee_Head"
head.scale = (1, 0.9, 0.9)
head.data.materials.append(mat_body)

# Eyes
mat_eye = bpy.data.materials.new(name="Eye_Mat")
mat_eye.use_nodes = True
bsdf = mat_eye.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.05, 0.05, 0.05, 1)
bsdf.inputs["Roughness"].default_value = 0.1

bpy.ops.mesh.primitive_uv_sphere_add(radius=0.04, location=(1.82, 0.06, 0.42))
eye1 = bpy.context.active_object
eye1.name = "Bee_Eye_R"
eye1.data.materials.append(mat_eye)

bpy.ops.mesh.primitive_uv_sphere_add(radius=0.04, location=(1.82, -0.06, 0.42))
eye2 = bpy.context.active_object
eye2.name = "Bee_Eye_L"
eye2.data.materials.append(mat_eye)

# Antennae
for side in [-1, 1]:
    bpy.ops.mesh.primitive_cylinder_add(radius=0.008, depth=0.25, location=(1.78, 0.03*side, 0.55))
    antenna = bpy.context.active_object
    antenna.name = f"Antenna_{side}"
    antenna.rotation_euler = (side * 0.4, 0, side * 0.2)
    antenna.data.materials.append(mat_eye)
    
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.02, location=(1.82, 0.05*side, 0.7))
    tip = bpy.context.active_object
    tip.name = f"Antenna_Tip_{side}"
    tip.data.materials.append(mat_eye)

# Wings
mat_wing = bpy.data.materials.new(name="Wing_Mat")
mat_wing.use_nodes = True
mat_wing.blend_method = 'BLEND'
bsdf = mat_wing.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.9, 0.95, 1, 0.35)
bsdf.inputs["Alpha"].default_value = 0.35
bsdf.inputs["Roughness"].default_value = 0.02
bsdf.inputs["Metallic"].default_value = 0.1

# Top wing
bpy.ops.mesh.primitive_plane_add(size=0.35, location=(1.45, 0.25, 0.55))
wing_top = bpy.context.active_object
wing_top.name = "Wing_Top"
wing_top.scale = (1.2, 0.7, 1)
wing_top.rotation_euler = (0.3, 0, 0.35)
wing_top.data.materials.append(mat_wing)

# Bottom wing
bpy.ops.mesh.primitive_plane_add(size=0.28, location=(1.45, -0.2, 0.45))
wing_bot = bpy.context.active_object
wing_bot.name = "Wing_Bottom"
wing_bot.scale = (1.1, 0.65, 1)
wing_bot.rotation_euler = (-0.15, 0, 0.25)
wing_bot.data.materials.append(mat_wing)

# Stinger
bpy.ops.mesh.primitive_cone_add(radius1=0.02, depth=0.1, location=(1.28, 0, 0.4))
stinger = bpy.context.active_object
stinger.name = "Stinger"
stinger.rotation_euler = (math.pi, 0, 0)
stinger.data.materials.append(mat_stripe)

# Legs
mat_legs = bpy.data.materials.new(name="Legs_Mat")
mat_legs.use_nodes = True
bsdf = mat_legs.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.15, 0.12, 0.08, 1)

for i, (y, z) in enumerate([(0.12, 0.25), (-0.1, 0.3), (0.08, 0.35)]):
    bpy.ops.mesh.primitive_cylinder_add(radius=0.012, depth=0.15, location=(1.4, y, z))
    leg = bpy.context.active_object
    leg.name = f"Leg_{i}"
    leg.rotation_euler = (0.3 * (1 if y > 0 else -1), 0, 0.5)
    leg.data.materials.append(mat_legs)

# ========== LIGHTING ==========
# Sun light
bpy.ops.object.light_add(type='SUN', location=(3, 3, 5))
sun = bpy.context.active_object
sun.name = "Sun"
sun.data.energy = 2.5
sun.data.color = (1.0, 0.98, 0.95)

# Fill light
bpy.ops.object.light_add(type='POINT', location=(-2, -2, 3))
fill = bpy.context.active_object
fill.name = "Fill"
fill.data.energy = 150
fill.data.color = (0.9, 0.92, 1.0)

# Rim light
bpy.ops.object.light_add(type='SPOT', location=(1, 2, 2))
rim = bpy.context.active_object
rim.name = "Rim"
rim.data.energy = 50
rim.data.color = (1.0, 0.95, 0.9)

# ========== ENVIRONMENT ==========
# World background
bpy.context.scene.world = bpy.data.worlds.new("World")
world = bpy.context.scene.world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = (0.6, 0.75, 0.9, 1)

print("Detailed Bee and Flower created!")