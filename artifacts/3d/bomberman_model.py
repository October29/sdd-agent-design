import bpy
import math
import traceback

def model_bomberman():
    import math
    def create_mat(name, color, roughness=0.5, metallic=0.0):
        mat = bpy.data.materials.new(name=name)
        mat.use_nodes = True
        nodes = mat.node_tree.nodes
        bsdf = nodes.get("Principled BSDF")
        if bsdf:
            bsdf.inputs['Base Color'].default_value = color
            bsdf.inputs['Roughness'].default_value = roughness
            bsdf.inputs['Metallic'].default_value = metallic
        return mat

    try:
        # Clear existing mesh objects
        bpy.ops.object.select_all(action='DESELECT')
        for obj in bpy.data.objects:
            if obj.type == 'MESH':
                obj.select_set(True)
        bpy.ops.object.delete()

        # Materials
        white_mat = create_mat("White", (1, 1, 1, 1), roughness=0.2)
        pink_mat = create_mat("Pink", (1, 0.2, 0.5, 1), roughness=0.3)
        blue_mat = create_mat("Blue", (0.1, 0.1, 0.8, 1), roughness=0.4)
        black_mat = create_mat("Black", (0.02, 0.02, 0.02, 1), roughness=0.1)
        gold_mat = create_mat("Gold", (0.8, 0.6, 0.1, 1), roughness=0.1, metallic=0.8)
        flesh_mat = create_mat("Flesh", (1, 0.8, 0.6, 1), roughness=0.5)

        # 1. Head
        bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, location=(0, 0, 2.5))
        head = bpy.context.active_object
        head.name = "Head"
        head.data.materials.append(white_mat)
        bpy.ops.object.shade_smooth()

        # 2. Face Visor
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.8, location=(0, -0.4, 2.5))
        visor = bpy.context.active_object
        visor.name = "Visor"
        visor.scale = (1, 0.6, 0.8)
        visor.data.materials.append(flesh_mat)
        bpy.ops.object.shade_smooth()

        # 3. Eyes
        for side in [-1, 1]:
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.1, location=(0.2 * side, -1.0, 2.6))
            eye = bpy.context.active_object
            eye.scale = (0.5, 0.1, 1.5)
            eye.data.materials.append(black_mat)
            eye.name = f"Eye.{'L' if side < 0 else 'R'}"

        # 4. Antenna
        bpy.ops.mesh.primitive_cylinder_add(radius=0.05, depth=0.3, location=(0, 0, 3.5))
        bpy.context.active_object.data.materials.append(white_mat)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.2, location=(0, 0, 3.7))
        bpy.context.active_object.data.materials.append(pink_mat)

        # 5. Body
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.7, location=(0, 0, 1.3))
        body = bpy.context.active_object
        body.scale = (1, 1, 1.3)
        body.data.materials.append(blue_mat)
        bpy.ops.object.shade_smooth()

        # 6. Belt
        bpy.ops.mesh.primitive_cylinder_add(radius=0.72, depth=0.2, location=(0, 0, 1.3))
        bpy.context.active_object.data.materials.append(black_mat)
        bpy.ops.mesh.primitive_cube_add(size=0.15, location=(0, -0.75, 1.3))
        bpy.context.active_object.scale = (1.5, 0.5, 1)
        bpy.context.active_object.data.materials.append(gold_mat)

        # 7. Limbs
        for side in [-1, 1]:
            bpy.ops.mesh.primitive_cylinder_add(radius=0.1, depth=0.8, location=(0.9 * side, 0, 1.5))
            bpy.context.active_object.rotation_euler[1] = math.radians(45 * side)
            bpy.context.active_object.data.materials.append(white_mat)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.25, location=(1.2 * side, 0, 1.8))
            bpy.context.active_object.data.materials.append(pink_mat)

        for side in [-1, 1]:
            bpy.ops.mesh.primitive_cylinder_add(radius=0.15, depth=0.6, location=(0.4 * side, 0, 0.5))
            bpy.context.active_object.data.materials.append(white_mat)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.3, location=(0.4 * side, -0.2, 0.1))
            bpy.context.active_object.scale = (1, 1.5, 0.6)
            bpy.context.active_object.data.materials.append(pink_mat)

        bpy.ops.wm.save_as_mainfile(filepath="/home/autumn/sdd-agent-desing/bomberman.blend")
        return "Success"
    except Exception as e:
        with open("/home/autumn/sdd-agent-desing/blender_error.log", "w") as f:
            f.write(traceback.format_exc())
        return str(e)

model_bomberman()
