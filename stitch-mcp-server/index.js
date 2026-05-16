require("dotenv").config({ path: require("path").resolve(__dirname, "../", ".env") });

const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { CallToolRequestSchema, ListToolsRequestSchema } = require("@modelcontextprotocol/sdk/types.js");

const STITCH_API_KEY = process.env.STITCH_API_KEY;
if (!STITCH_API_KEY) {
  console.error("Error: STITCH_API_KEY no encontrada.");
  process.exit(1);
}

const API_BASE = "https://stitch.googleapis.com/mcp";

const headers = {
  "X-Stitch-Api-Key": STITCH_API_KEY,
  "Content-Type": "application/json",
};

async function fetchStitch(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  try {
    const response = await fetch(url, {
      ...options,
      headers: { ...headers, ...options.headers },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error en fetchStitch (${url}):`, error.message);
    throw error;
  }
}

const server = new Server(
  {
    name: "stitch-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

const tools = [
  {
    name: "list_projects",
    description: "List all Stitch projects for the authenticated user",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_screen",
    description: "Get details of a specific screen including metadata",
    inputSchema: {
      type: "object",
      properties: {
        projectId: { type: "string", description: "The Stitch project ID" },
        screenId: { type: "string", description: "The screen ID to retrieve" },
      },
      required: ["projectId", "screenId"],
    },
  },
  {
    name: "get_screen_code",
    description: "Get the HTML code of a generated screen",
    inputSchema: {
      type: "object",
      properties: {
        projectId: { type: "string", description: "The Stitch project ID" },
        screenId: { type: "string", description: "The screen ID" },
      },
      required: ["projectId", "screenId"],
    },
  },
  {
    name: "list_screens",
    description: "List all screens in a project",
    inputSchema: {
      type: "object",
      properties: {
        projectId: { type: "string", description: "The Stitch project ID" },
      },
      required: ["projectId"],
    },
  },
  {
    name: "generate_screen_from_text",
    description: "Generate a UI screen from a text description prompt",
    inputSchema: {
      type: "object",
      properties: {
        prompt: { type: "string", description: "Detailed description of the UI to generate" },
        platform: { type: "string", enum: ["web", "mobile", "tablet"], default: "web", description: "Target platform" },
        projectId: { type: "string", description: "Optional project ID to add screen to" },
      },
      required: ["prompt"],
    },
  },
  {
    name: "edit_screen",
    description: "Edit an existing screen with modification instructions",
    inputSchema: {
      type: "object",
      properties: {
        screenId: { type: "string", description: "The screen ID to edit" },
        instructions: { type: "string", description: "Description of changes to make" },
        projectId: { type: "string", description: "The project ID" },
      },
      required: ["screenId", "instructions", "projectId"],
    },
  },
];

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "list_projects") {
      const data = await fetchStitch("/projects");
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    if (name === "get_screen") {
      const data = await fetchStitch(`/projects/${args.projectId}/screens/${args.screenId}`);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    if (name === "get_screen_code") {
      const data = await fetchStitch(`/projects/${args.projectId}/screens/${args.screenId}/code`);
      return { content: [{ type: "text", text: data.code || JSON.stringify(data, null, 2) }] };
    }

    if (name === "list_screens") {
      const data = await fetchStitch(`/projects/${args.projectId}/screens`);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    if (name === "generate_screen_from_text") {
      const data = await fetchStitch("/screens/generate", {
        method: "POST",
        body: JSON.stringify({
          prompt: args.prompt,
          platform: args.platform || "web",
          ...(args.projectId && { projectId: args.projectId }),
        }),
      });
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    if (name === "edit_screen") {
      const data = await fetchStitch(`/projects/${args.projectId}/screens/${args.screenId}`, {
        method: "PATCH",
        body: JSON.stringify({ instructions: args.instructions }),
      });
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    throw new Error(`Tool not found: ${name}`);
  } catch (error) {
    const message = error.message || "Unknown error";
    return { isError: true, content: [{ type: "text", text: `Stitch API Error: ${message}` }] };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Stitch MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});