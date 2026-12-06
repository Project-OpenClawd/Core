export type Block = 
  | { type: "text"; text: string }
  | { type: "tool_use"; id: string; name: string; input: unknown }
  | { type: "tool_result"; tool_use_id: string; content: string | Block[] }
  | { type: "thinking"; thinking: string; signature?: string }