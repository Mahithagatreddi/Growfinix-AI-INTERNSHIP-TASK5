import { streamText } from 'ai';
import { google } from '@ai-sdk/google';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

interface ChatMessage {
  role: 'system' | 'user' | 'assistant' | 'data';
  content?: string;
  parts?: Array<{ type: string; text?: string }>;
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages) {
      return new Response('No messages provided', { status: 400 });
    }

    // Ask Gemini for a streaming chat completion
    const result = streamText({
      model: google('gemini-2.5-flash'),
      messages: messages.map((m: ChatMessage) => ({
        role: m.role,
        content: m.content || (m.parts ? m.parts.map(p => p.type === 'text' ? p.text : '').join('') : '')
      })),
      system: "You are a helpful AI Assistant designed to help with frontend development tasks, writing code, and formatting markdown.",
    });

    return result.toUIMessageStreamResponse();
  } catch (e) {
    console.error("API error:", e);
    return new Response('An error occurred', { status: 500 });
  }
}
