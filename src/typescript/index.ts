import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { TodoistApi } from "@doist/todoist-api-typescript";
import { z } from "zod";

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

server.registerTool(
  "todoist_get_completed_tasks_by_date",
  {
    description:
      "Get completed tasks for a specific date from Todoist by completion date",
    inputSchema: {
      date: z
        .string()
        .describe("Target date in YYYY-MM-DD format (e.g. 2024-01-15)"),
    },
  },
  async ({ date }) => {
    const since = `${date}T00:00:00`;
    const until = `${date}T23:59:59`;

    const result = await todoistApi.getCompletedTasksByCompletionDate({
      since,
      until,
    });
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  },
);

server.registerTool(
  "todoist_get_comments_by_task_id",
  {
    description: "Get all comments for a specific task from Todoist",
    inputSchema: {
      task_id: z.string().describe("The task ID to get comments for"),
    },
  },
  async ({ task_id }) => {
    const comments = await todoistApi.getComments({ taskId: task_id });
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(comments, null, 2),
        },
      ],
    };
  },
);

server.registerTool(
  "todoist_create_task_to_inbox",
  {
    description: "Create a new task in Todoist Inbox",
    inputSchema: {
      content: z.string().describe("The task title"),
      description: z.string().optional().describe("Additional details for the task"),
    },
  },
  async ({ content, description }: { content: string; description?: string }) => {
    const task = await todoistApi.addTask({ content, description });
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(task, null, 2),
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
