const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { CallToolRequestSchema, ListToolsRequestSchema } = require("@modelcontextprotocol/sdk/types.js");

const FIGMA_API_KEY = process.env.FIGMA_API_KEY;
if (!FIGMA_API_KEY) {
  console.error("Error: FIGMA_API_KEY not found. Set FIGMA_ACCESS_TOKEN in .env");
  process.exit(1);
}

const API_BASE = "https://api.figma.com/v1";

const headers = {
  "X-Figma-Token": FIGMA_API_KEY,
};

const server = new Server(
  {
    name: "figma-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

async function fetchFigma(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: { ...headers, ...options.headers },
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.err || `HTTP ${response.status}`);
  }
  return data;
}

function transformToDesignContext(fileData, componentsData, stylesData, variablesData, focusNodeIds) {
  const transformed = {
    meta: {
      name: fileData.name,
      lastModified: fileData.lastModified,
      version: fileData.version,
    },
    designTokens: {
      colors: [],
      typography: [],
      effects: [],
    },
    components: [],
    pages: [],
    structure: [],
  };

  if (stylesData.styles) {
    for (const [id, style] of Object.entries(stylesData.styles)) {
      if (style.style_type === "FILL") {
        transformed.designTokens.colors.push({
          id,
          name: style.name,
          ref: style.description || style.name,
        });
      } else if (style.style_type === "TEXT") {
        transformed.designTokens.typography.push({
          id,
          name: style.name,
          ref: style.description || style.name,
        });
      } else if (style.style_type === "EFFECT") {
        transformed.designTokens.effects.push({
          id,
          name: style.name,
          ref: style.description || style.name,
        });
      }
    }
  }

  if (variablesData.meta?.variables) {
    for (const [id, variable] of Object.entries(variablesData.meta.variables)) {
      if (variable.resolvedType === "COLOR") {
        transformed.designTokens.colors.push({
          id,
          name: variable.name,
          isVariable: true,
          description: `Use variable: ${variable.name}`,
        });
      }
    }
  }

  if (componentsData.components) {
    for (const [id, comp] of Object.entries(componentsData.components)) {
      transformed.components.push({
        id,
        name: comp.name,
        description: comp.description || "",
        containsOverrides: comp.containsOverloads || false,
      });
    }
  }

  function extractFrame(frame, pageName) {
    const node = {
      id: frame.id,
      name: frame.name,
      type: frame.type,
      visible: frame.visible,
    };

    if (frame.children) {
      node.children = frame.children
        .filter(c => c.visible !== false)
        .map(c => extractFrame(c, pageName));
    }

    if (frame.layoutMode) {
      node.layout = {
        mode: frame.layoutMode,
        gap: frame.itemSpacing,
        paddingTop: frame.paddingTop,
        paddingRight: frame.paddingRight,
        paddingBottom: frame.paddingBottom,
        paddingLeft: frame.paddingLeft,
        alignItems: frame.alignItems,
        justifyContent: frame.justifyContent,
        counterAxisSizingMode: frame.counterAxisSizingMode,
      };
    }

    if (frame.fills && frame.fills.length > 0) {
      const fill = frame.fills[0];
      if (fill.type === "SOLID" && fill.color) {
        node.backgroundColor = rgbaToHex(fill.color);
      }
    }

    if (frame.primaryAxisSizingMode) {
      node.sizingMode = {
        primary: frame.primaryAxisSizingMode,
        counter: frame.counterAxisSizingMode,
      };
    }

    if (frame.constraints) {
      node.constraints = frame.constraints;
    }

    if (frame.blendMode && frame.blendMode !== "NORMAL") {
      node.blendMode = frame.blendMode;
    }

    return node;
  }

  if (fileData.document.children) {
    for (const page of fileData.document.children) {
      const pageInfo = {
        name: page.name,
        frames: [],
      };

      for (const frame of page.children) {
        if (frame.visible === false) continue;
        
        if (focusNodeIds && !focusNodeIds.split(',').includes(frame.id)) {
          continue;
        }

        if (frame.type === "FRAME" || frame.type === "COMPONENT" || frame.type === "COMPONENT_SET") {
          pageInfo.frames.push(extractFrame(frame, page.name));
        }
      }

      if (pageInfo.frames.length > 0) {
        transformed.pages.push(pageInfo);
      }
    }
  }

  return transformed;
}

function rgbaToHex(color) {
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);
  const a = color.a !== undefined ? color.a : 1;
  
  const toHex = (n) => n.toString(16).padStart(2, '0');
  
  if (a < 1) {
    return `#${toHex(r)}${toHex(g)}${toHex(b)}${toHex(Math.round(a * 255))}`;
  }
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

const tools = [
  {
    name: "get_file",
    description: "Get full Figma file data including document structure",
    inputSchema: {
      type: "object",
      properties: {
        file_key: { type: "string", description: "Figma file key (from URL)" },
      },
      required: ["file_key"],
    },
  },
  {
    name: "get_file_nodes",
    description: "Get specific nodes from a Figma file",
    inputSchema: {
      type: "object",
      properties: {
        file_key: { type: "string", description: "Figma file key" },
        node_ids: { type: "string", description: "Comma-separated node IDs" },
      },
      required: ["file_key", "node_ids"],
    },
  },
  {
    name: "get_images",
    description: "Get PNG/JPG renders of Figma nodes",
    inputSchema: {
      type: "object",
      properties: {
        file_key: { type: "string", description: "Figma file key" },
        node_ids: { type: "string", description: "Comma-separated node IDs" },
        format: { type: "string", enum: ["png", "jpg", "svg", "pdf"], default: "png" },
        scale: { type: "number", default: 2 },
      },
      required: ["file_key", "node_ids"],
    },
  },
  {
    name: "get_styles",
    description: "Get all styles (colors, effects, text) from a Figma file",
    inputSchema: {
      type: "object",
      properties: {
        file_key: { type: "string", description: "Figma file key" },
      },
      required: ["file_key"],
    },
  },
  {
    name: "get_components",
    description: "Get all components from a Figma file",
    inputSchema: {
      type: "object",
      properties: {
        file_key: { type: "string", description: "Figma file key" },
      },
      required: ["file_key"],
    },
  },
  {
    name: "get_local_variables",
    description: "Get local variables (color, typography, spacing) from a Figma file - essential for design token extraction",
    inputSchema: {
      type: "object",
      properties: {
        file_key: { type: "string", description: "Figma file key" },
      },
      required: ["file_key"],
    },
  },
  {
    name: "get_design_context",
    description: "Get optimized design context for AI replication - extracts components, variables, and structure in a simplified format",
    inputSchema: {
      type: "object",
      properties: {
        file_key: { type: "string", description: "Figma file key" },
        node_ids: { type: "string", description: "Optional: comma-separated node IDs to focus on" },
      },
      required: ["file_key"],
    },
  },
];

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "get_file") {
      const data = await fetchFigma(`/files/${args.file_key}`);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    if (name === "get_file_nodes") {
      const data = await fetchFigma(`/files/${args.file_key}/nodes?ids=${args.node_ids}`);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    if (name === "get_images") {
      const data = await fetchFigma(
        `/images/${args.file_key}?ids=${args.node_ids}&format=${args.format || "png"}&scale=${args.scale || 2}`
      );
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    if (name === "get_styles") {
      const data = await fetchFigma(`/files/${args.file_key}/styles`);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    if (name === "get_components") {
      const data = await fetchFigma(`/files/${args.file_key}/components`);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    if (name === "get_local_variables") {
      const data = await fetchFigma(`/files/${args.file_key}/variables`);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }

    if (name === "get_design_context") {
      const fileData = await fetchFigma(`/files/${args.file_key}`);
      const componentsData = await fetchFigma(`/files/${args.file_key}/components`);
      const stylesData = await fetchFigma(`/files/${args.file_key}/styles`);
      
      let variablesData = { meta: { variables: {}, variableCollections: {} } };
      try {
        variablesData = await fetchFigma(`/files/${args.file_key}/variables`);
      } catch (e) {
        console.error("Variables not available for this file");
      }

      const context = transformToDesignContext(fileData, componentsData, stylesData, variablesData, args.node_ids);
      return { content: [{ type: "text", text: JSON.stringify(context, null, 2) }] };
    }

    throw new Error(`Tool not found: ${name}`);
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: error.message }] };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Figma MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});