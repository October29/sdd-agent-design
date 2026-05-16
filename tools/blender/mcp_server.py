import socket
import json
import sys
import traceback
from mcp.server.fastmcp import FastMCP

# Create an MCP server
mcp = FastMCP("Blender")

def send_to_blender(code: str, port: int = 9876):
    """Utility to send Python code to the Blender socket server."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.settimeout(5.0)
            s.connect(('localhost', port))
            s.sendall(code.encode('utf-8'))
            response = s.recv(65536).decode('utf-8')
            return json.loads(response)
    except ConnectionRefusedError:
        return {
            "status": "error", 
            "message": "Blender MCP Bridge is not running in Blender.",
            "instructions": "1. Open Blender. 2. Go to N-Panel > MCP Tab. 3. Click 'Start MCP Server'."
        }
    except socket.timeout:
        return {"status": "error", "message": "Connection to Blender timed out."}
    except Exception as e:
        return {"status": "error", "message": str(e)}

@mcp.tool()
def check_blender_connection() -> str:
    """Checks if the Blender MCP Bridge is active and reachable."""
    code = "import bpy; result = f'Connected to Blender {bpy.app.version_string}'"
    result = send_to_blender(code)
    return json.dumps(result, indent=2)

@mcp.tool()
def run_bpy_script(code: str) -> str:
    """
    Executes arbitrary Blender Python (bpy) code.
    IMPORTANT: Include 'import bpy' and other dependencies inside your script.
    Use this for complex operations, custom setups, or when other tools are insufficient.
    """
    result = send_to_blender(code)
    return json.dumps(result, indent=2)

@mcp.tool()
def create_primitive(type: str, name: str = "NewObject", location: list = [0,0,0], scale: list = [1,1,1]) -> str:
    """
    Creates a basic 3D primitive.
    Supported types: 'cube', 'sphere', 'cylinder', 'cone', 'torus', 'plane', 'monkey'.
    """
    code = f"""
import bpy
type = '{type}'.lower()
name = '{name}'
loc = {location}
scale = {scale}

try:
    if type == 'cube': bpy.ops.mesh.primitive_cube_add(location=loc, scale=scale)
    elif type == 'sphere': bpy.ops.mesh.primitive_uv_sphere_add(location=loc, scale=scale)
    elif type == 'cylinder': bpy.ops.mesh.primitive_cylinder_add(location=loc, scale=scale)
    elif type == 'cone': bpy.ops.mesh.primitive_cone_add(location=loc, scale=scale)
    elif type == 'torus': bpy.ops.mesh.primitive_torus_add(location=loc, scale=scale)
    elif type == 'plane': bpy.ops.mesh.primitive_plane_add(location=loc, scale=scale)
    elif type == 'monkey': bpy.ops.mesh.primitive_monkey_add(location=loc, scale=scale)

    obj = bpy.context.active_object
    obj.name = name
    result = f"Created {{type}} named {{name}} at {{loc}}"
except Exception as e:
    result = f"Error creating primitive: {{str(e)}}"
"""
    result = send_to_blender(code)
    return json.dumps(result, indent=2)

@mcp.tool()
def apply_material(object_name: str, color: list = [1, 1, 1, 1], roughness: float = 0.5, metallic: float = 0.0) -> str:
    """
    Applies a basic PBR material to an object.
    color: [R, G, B, A] (0.0 to 1.0)
    """
    code = f"""
import bpy
obj = bpy.data.objects.get('{object_name}')
if obj:
    mat = bpy.data.materials.new(name=f"Mat_{object_name}")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs['Base Color'].default_value = {color}
        bsdf.inputs['Roughness'].default_value = {roughness}
        bsdf.inputs['Metallic'].default_value = {metallic}
    
    if obj.data.materials:
        obj.data.materials[0] = mat
    else:
        obj.data.materials.append(mat)
    result = f"Applied material to {{object_name}}"
else:
    result = f"Object '{{object_name}}' not found"
"""
    result = send_to_blender(code)
    return json.dumps(result, indent=2)

@mcp.tool()
def get_scene_info() -> str:
    """Returns a list of all objects in the current Blender scene."""
    code = """
import bpy
result = [obj.name for obj in bpy.data.objects]
"""
    result = send_to_blender(code)
    return json.dumps(result, indent=2)

if __name__ == "__main__":
    mcp.run()
    
@mcp.tool()
def render_and_capture() -> str:
    """Renderiza la escena y retorna la imagen en base64 para que el modelo la analice."""
    code = "tool_name = 'render_and_capture'"
    result = send_to_blender(code)
    return json.dumps(result, indent=2)
