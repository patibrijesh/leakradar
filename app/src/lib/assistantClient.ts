// LLM client for the Leak assistant drawer.
// The prototype called a built-in model API with tool definitions. There is no backend yet,
// so `completeChat` is the single integration point: replace its body with a call to your backend,
// which should run the tool-use loop (calling `tool.run(input)` for each tool_use block) and return
// the assistant's final text.
import type { AssistantTool } from './assistantTools';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface CompleteChatRequest {
  model: string;
  max_tokens: number;
  system: string;
  messages: ChatMessage[];
  tools: AssistantTool[];
}

export const ASSISTANT_PLACEHOLDER =
  "The assistant backend isn't connected yet, so I can't answer questions in this build. Once the LLM endpoint is wired up I'll be able to read leads, isolation plans, pipe history and crews for you.";

/** Sends the conversation (with tools) to the LLM and resolves with the assistant's reply text. */
export async function completeChat(req: CompleteChatRequest): Promise<string> {
  void req; // No network calls until a backend exists.
  return ASSISTANT_PLACEHOLDER;
}
