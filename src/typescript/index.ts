import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { TodoistApi } from "@doist/todoist-api-typescript";

function getApiToken(): string {
  const token = process.env.TODOIST_API_TOKEN;
  if (!token) {
    console.error("TODOIST_API_TOKEN environment variable is not set");
    process.exit(1);
  }
  return token;
}

const todoistApi = new TodoistApi(getApiToken());

// Create server instance
const server = new McpServer({
  name: "todoist-mcp-for-lineai",
  version: "1.0.0",
});

// Register tools
server.registerTool(
  "todoist_get_all_tasks",
  {
    description: "Get all tasks from Todoist",
  },
  async () => {
    const tasks = await todoistApi.getTasks();
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(tasks, null, 2),
        },
      ],
    };
  },
);

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Todoist MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
