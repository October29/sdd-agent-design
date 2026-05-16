require("dotenv").config({ path: require("path").resolve(__dirname, "../", ".env") });

const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { CallToolRequestSchema, ListToolsRequestSchema } = require("@modelcontextprotocol/sdk/types.js");
const { HfInference } = require("@huggingface/inference");

const HF_TOKEN = process.env.HF_TOKEN;
if (!HF_TOKEN) {
  console.error("❌ Error: HF_TOKEN no encontrado. Agrega HF_TOKEN=hf_xxx a tu archivo .env");
  process.exit(1);
}

const hf = new HfInference(HF_TOKEN);

const server = new Server(
  {
    name: "huggingface-mcp",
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
    name: "list_models",
    description: "Search and list models on Hugging Face Hub",
    inputSchema: {
      type: "object",
      properties: {
        search: { type: "string", description: "Search query (e.g. 'llama', 'bert')" },
        task: { type: "string", description: "Filter by task (e.g. 'text-generation', 'text-classification')" },
        limit: { type: "number", default: 5 },
      },
    },
  },
  {
    name: "text_generation",
    description: "Run text generation inference using a Hugging Face model",
    inputSchema: {
      type: "object",
      properties: {
        model: { type: "string", description: "Model ID (e.g. 'gpt2', 'meta-llama/Llama-3-8B-Instruct')" },
        inputs: { type: "string", description: "Prompt for the model" },
        parameters: { 
          type: "object", 
          properties: {
            max_new_tokens: { type: "number" },
            temperature: { type: "number" }
          }
        },
      },
      required: ["model", "inputs"],
    },
  },
  {
    name: "get_model_info",
    description: "Get detailed information and README (documentation) for a specific model",
    inputSchema: {
      type: "object",
      properties: {
        modelId: { type: "string", description: "The model ID on Hugging Face" },
      },
      required: ["modelId"],
    },
  },
];

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "list_models") {
      // We use the fetch API as @huggingface/inference doesn't have a direct listModels helper for Hub search
      const response = await fetch(`https://huggingface.co/api/models?search=${args.search || ""}&filter=${args.task || ""}&limit=${args.limit || 5}&full=false&config=false`);
      const data = await response.json();
      return {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      };
    }

    if (name === "text_generation") {
      const result = await hf.textGeneration({
        model: args.model,
        inputs: args.inputs,
        parameters: args.parameters,
      });
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }

    if (name === "get_model_info") {
      const response = await fetch(`https://huggingface.co/api/models/${args.modelId}`);
      const info = await response.json();
      
      // Try to get README content if possible
      const readmeResponse = await fetch(`https://huggingface.co/api/models/${args.modelId}/raw/main/README.md`);
      const readme = await readmeResponse.text();

      return {
        content: [{ 
          type: "text", 
          text: `MODEL INFO:\n${JSON.stringify(info, null, 2)}\n\nREADME/DOCUMENTATION:\n${readme}` 
        }],
      };
    }

    throw new Error(`Tool not found: ${name}`);
  } catch (error) {
    return {
      isError: true,
      content: [{ type: "text", text: error.message }],
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Hugging Face MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
