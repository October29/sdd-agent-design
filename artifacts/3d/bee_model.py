import bpy
import math

# Limpiar escena
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

# Crear materiales
def create_material(name, color, metallic=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    nodes.clear()
    
    bsdf = nodes.new('ShaderNodeBsdfPrincipled')
    bsdf.location = (0, 0)
    bsdf.inputs['Base Color'].default_value = (*color, 1.0)
    bsdf.inputs['Metallic'].default_value = metallic
    
    output = nodes.new('ShaderNodeOutputMaterial')
    output.location = (400, 0)
    
    mat.node_tree.links.new(bsdf.outputs['BSDF'], output.inputs['Surface'])
    return mat

# Materiales de la abeja
yellow_mat = create_material("Abeja_Amarilla", (0.9, 0.8, 0.1, 1.0))
black_mat = create_material("Abeja_Negra", (0.1, 0.1, 0.1, 1.0))
wing_mat = create_material("Abeja_Alas", (0.95, 0.95, 0.9, 0.3))

# Body (Abdomen)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.8, segments=32, ring_count=16)
abdomen = bpy.context.active_object
abdomen.name = "Abeja_Abdomen"
abdomen.data.materials.append(yellow_mat)

# Escalar y rotar abdomen
abdomen.scale = (0.6, 0.6, 1.5)
bpy.ops.object.transform_apply(scale=True)

# Head (Cabeza)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.5, segments=32, ring_count=16)
head = bpy.context.active_object
head.name = "Abeja_Cabeza"
head.data.materials.append(black_mat)
head.location = (1.0, 0, 0)

# Thorax (Tórax)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.55, segments=32, ring_count=16)
thorax = bpy.context.active_object
thorax.name = "Abeja_Torax"
thorax.data.materials.append(black_mat)
thorax.location = (0.3, 0, 0)

# Antenas
def create_antenna(location, rotation):
    bpy.ops.mesh.primitive_cylinder_add(radius=0.03, depth=0.6, segments=8)
    antenna = bpy.context.active_object
    antenna.name = "Abeja_Antena"
    antenna.data.materials.append(black_mat)
    antenna.location = location
    antenna.rotation_euler = rotation
    antenna.scale = (1, 1, 0.5)
    bpy.ops.object.transform_apply(scale=True)

create_antenna((1.2, 0.3, 0.4), (0, 0, 0.2))
create_antenna((1.2, -0.3, 0.4), (0, 0, -0.2))

# Alas (2 alas)
for i, offset in enumerate([0.3, -0.3]):
    bpy.ops.mesh.primitive_plane_add(radius=0.4, segments=4)
    wing = bpy.context.active_object
    wing.name = f"Abeja_Alas_{i}"
    wing.data.materials.append(wing_mat)
    wing.location = (-0.2, offset, 0.1)
    wing.rotation_euler = (0, math.radians(20), math.radians(offset * 30))
    # Escalar alas
    wing.scale = (1, 0.5, 1)
    bpy.ops.object.transform_apply(scale=True)

# Patas (6 patas)
for side in [-1, 1]:
    for leg in range(3):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=0.5, segments=8)
        leg_obj = bpy.context.active_object
        leg_obj.name = f"Abeja_Pata_{leg}_{side}"
        leg_obj.data.materials.append(black_mat)
        
        # Posicionar patas
        if leg == 0:
            loc = (-0.5, side * 0.4, -0.3)
        elif leg == 1:
            loc = (-0.2, side * 0.4, -0.4)
        else:
            loc = (0.2, side * 0.4, -0.3)
            
        leg_obj.location = loc
        leg_obj.rotation_euler = (math.radians(45), 0, math.radians(side * 20))
        bpy.ops.object.transform_apply(scale=True)

# Ojos
for side in [-1, 1]:
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.12, segments=16, ring_count=8)
    eye = bpy.context.active_object
    eye.name = f"Abeja_Ojo_{side}"
    eye.data.materials.append(black_mat)
    eye.location = (1.3, side * 0.2, 0.2)
    bpy.ops.object.transform_apply(scale=True)

# Cíngulos (rayas negras del abdomen)
for i in range(4):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.6, segments=32, ring_count=4)
    stripe = bpy.context.active_object
    stripe.name = f"Abeja_Cingulo_{i}"
    stripe.data.materials.append(black_mat)
    stripe.location = (-0.3 - i * 0.3, 0, 0)
    stripe.scale = (0.62, 0.62, 0.08)
    bpy.ops.object.transform_apply(scale=True)

# Centrar y organizar
bpy.ops.object.select_all(action='DESELECT')
bpy.ops.object.mode_set(mode='OBJECT')

print("Modelo de abeja creado exitosamente!")
print(f"Objetos creados: {[obj.name for obj in bpy.context.scene.objects]}")
