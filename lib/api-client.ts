// lib/api-client.ts

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  message: string;
  history: ChatMessage[];
  sessionId: string;
}

export interface ChatResponse {
  message: string;
}

const API_URL = '/api/chat';

export async function sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    let errorMsg = 'Failed to send message';
    try {
      const errData = await response.json();
      if (errData.message) errorMsg = errData.message;
    } catch (e) {}
    throw new Error(errorMsg);
  }

  const data = await response.json();
  
  return { message: data.message };
}
