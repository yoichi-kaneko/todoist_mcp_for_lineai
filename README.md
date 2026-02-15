# todoist_mcp_for_lineai

Todoist API と連携するための MCP (Model Context Protocol) サーバーです。

## 概要

自作の LINE AI「碧衣（あおい）」から Todoist のタスク情報を取得・活用するために作成しました。
特定のユースケース（LINE AI との連携）を前提としており、汎用的な利用はあまり想定していません。

## 免責事項

本リポジトリは自由にご使用いただけますが、使用した結果について一切の責任を負いません。
自己責任のもとでご利用ください。

## 実装済みツール

| ツール名 | 概要 |
|---|---|
| `todoist_get_all_tasks` | Todoist から全タスクを取得する |
| `todoist_get_completed_tasks_by_date` | 指定した日付（YYYY-MM-DD）に完了したタスクを取得する |
| `todoist_get_comments_by_task_id` | 指定したタスク ID に紐づくコメントを全件取得する |
