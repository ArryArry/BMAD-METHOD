import { get, post } from './api';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  type?: 'text' | 'stream' | 'complete';
}

interface StreamMessageCallback {
  onChunk: (content: string) => void;
  onComplete: (message: ChatMessage) => void;
  onError: (error: Error) => void;
}

export const chatService = {
  async sendMessage(
    content: string,
    projectId: string,
    callbacks?: StreamMessageCallback
  ): Promise<ChatMessage> {
    if (callbacks) {
      return this.streamMessage(content, projectId, callbacks);
    }
    return post<ChatMessage>('/chat/send', { content, projectId });
  },

  async streamMessage(
    content: string,
    projectId: string,
    callbacks: StreamMessageCallback
  ): Promise<ChatMessage> {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ content, projectId }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let fullContent = '';

    if (!reader) {
      throw new Error('Response body is not readable');
    }

    try {
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        const chunk = decoder.decode(value);
        fullContent += chunk;
        
        callbacks.onChunk(chunk);
      }

      const message: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: fullContent,
        timestamp: new Date().toISOString(),
        type: 'complete',
      };

      callbacks.onComplete(message);
      return message;
    } catch (error) {
      callbacks.onError(error as Error);
      throw error;
    }
  },

  async getHistory(projectId: string): Promise<ChatMessage[]> {
    return get<ChatMessage[]>(`/chat/history/${projectId}`);
  },

  async clearHistory(projectId: string): Promise<void> {
    return post<void>(`/chat/clear/${projectId}`, {});
  },
};
