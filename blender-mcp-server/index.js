const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { CallToolRequestSchema, ListToolsRequestSchema } = require("@modelcontextprotocol/sdk/types.js");
const net = require("net");

const server = new Server(
  {
    name: "blender-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

const BLENDER_PORT = 2992;

function sendToBlender(code) {
  return new Promise((resolve) => {
    try {
      const client = new net.Socket();
      client.connect(BLENDER_PORT, "localhost", () => {
        client.write(code);
      });
      client.setTimeout(5000);
      let data = "";
      client.on("data", (chunk) => {
        data += chunk;
      });
      client.on("timeout", () => {
        client.destroy();
        resolve({ status: "error", message: "Connection to Blender timed out." });
      });
      client.on("error", (err) => {
        resolve({
          status: "error",
          message: "Blender MCP Bridge is not running.",
          instructions: "1. Open Blender. 2. Go to N-Panel > MCP Tab. 3. Click 'Start MCP Server'.",
        });
      });
      client.on("close", () => {
        try {
          resolve(JSON.parse(data));
        } catch {
          resolve({ status: "error", message: "Invalid JSON from Blender" });
        }
      });
    } catch (e) {
      resolve({ status: "error", message: e.message });
    }
  });
}

const tools = [
  {
    name: "check_blender_connection",
    description: "Checks if the Blender MCP Bridge is active and reachable.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "run_bpy_script",
    description: "Executes arbitrary Blender Python (bpy) code.",
    inputSchema: {
      type: "object",
      properties: { code: { type: "string", description: "Python code to execute in Blender" } },
      required: ["code"],
    },
  },
  {
    name: "create_primitive",
    description: "Creates a basic 3D primitive.",
    inputSchema: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["cube", "sphere", "cylinder", "cone", "torus", "plane", "monkey"] },
        name: { type: "string", default: "NewObject" },
        location: { type: "array", items: { type: "number" }, default: [0, 0, 0] },
        scale: { type: "array", items: { type: "number" }, default: [1, 1, 1] },
      },
      required: ["type"],
    },
  },
  {
    name: "apply_material",
    description: "Applies a basic PBR material to an object.",
    inputSchema: {
      type: "object",
      properties: {
        object_name: { type: "string" },
        color: { type: "array", items: { type: "number" }, default: [1, 1, 1, 1] },
        roughness: { type: "number", default: 0.5 },
        metallic: { type: "number", default: 0.0 },
      },
      required: ["object_name"],
    },
  },
  {
    name: "get_scene_info",
    description: "Returns a list of all objects in the current Blender scene.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "render_and_capture",
    description: "Renderiza la escena y retorna la imagen en base64.",
    inputSchema: { type: "object", properties: {} },
  },
];

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "check_blender_connection") {
      const code = "import bpy; result = f'Connected to Blender {bpy.app.version_string}'";
      const result = await sendToBlender(code);
      return { content: [{ type: "text", text: JSON.stringify(result) }] };
    }

    if (name === "run_bpy_script") {
      const result = await sendToBlender(args.code);
      return { content: [{ type: "text", text: JSON.stringify(result) }] };
    }

    if (name === "create_primitive") {
      const code = `
import bpy
type = '${args.type}'.lower()
name = '${args.name}'
loc = ${JSON.stringify(args.location || [0,0,0])}
scale = ${JSON.stringify(args.scale || [1,1,1])}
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
    result = f"Created {type} named {name}"
except Exception as e:
    result = f"Error: {str(e)}"`;
      const result = await sendToBlender(code);
      return { content: [{ type: "text", text: JSON.stringify(result) }] };
    }

    if (name === "apply_material") {
      const code = `
import bpy
obj = bpy.data.objects.get('${args.object_name}')
if obj:
    mat = bpy.data.materials.new(name="Mat_${args.object_name}")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs['Base Color'].default_value = ${JSON.stringify(args.color || [1,1,1,1])}
        bsdf.inputs['Roughness'].default_value = ${args.roughness || 0.5}
        bsdf.inputs['Metallic'].default_value = ${args.metallic || 0.0}
    if obj.data.materials: obj.data.materials[0] = mat
    else: obj.data.materials.append(mat)
    result = f"Applied material to ${args.object_name}"
else:
    result = f"Object '${args.object_name}' not found"`;
      const result = await sendToBlender(code);
      return { content: [{ type: "text", text: JSON.stringify(result) }] };
    }

    if (name === "get_scene_info") {
      const code = "import bpy; result = [obj.name for obj in bpy.data.objects]";
      const result = await sendToBlender(code);
      return { content: [{ type: "text", text: JSON.stringify(result) }] };
    }

    if (name === "render_and_capture") {
      const code = "tool_name = 'render_and_capture'";
      const result = await sendToBlender(code);
      return { content: [{ type: "text", text: JSON.stringify(result) }] };
    }

    throw new Error(`Tool not found: ${name}`);
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: error.message }] };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Blender MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});