import axios from 'axios';

// OpenRouter API base URL
const OPENROUTER_API_BASE = 'https://openrouter.ai/api/v1';

export interface OpenRouterModel {
  id: string;
  name: string;
  description: string;
  pricing: {
    prompt: string;
    completion: string;
  };
  context_length: number;
  architecture: {
    modality: string;
    tokenizer: string;
    instruct_type: string | null;
  };
  top_provider: {
    name: string;
    is_moderated: boolean;
  };
  per_request_limits: {
    prompt_tokens: number | null;
    completion_tokens: number | null;
  };
}

export interface OpenRouterProvider {
  id: string;
  name: string;
  is_moderated: boolean;
  pricing: {
    prompt: string;
    completion: string;
  };
}

export interface OpenRouterChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface OpenRouterChatRequest {
  model: string;
  messages: OpenRouterChatMessage[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  stream?: boolean;
}

export interface OpenRouterChatResponse {
  id: string;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: 'assistant';
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

class OpenRouterAPI {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async request(endpoint: string, options: any = {}) {
    try {
      const response = await axios({
        url: `${OPENROUTER_API_BASE}${endpoint}`,
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://localhost:3000', // Replace with your actual domain
          'X-Title': 'AI Chat Platform',
          ...options.headers,
        },
        ...options,
      });
      return response.data;
    } catch (error: any) {
      console.error('OpenRouter API Error:', error.response?.data || error.message);
      throw new Error(error.response?.data?.error?.message || 'Failed to fetch from OpenRouter');
    }
  }

  async getModels(): Promise<OpenRouterModel[]> {
    const response = await this.request('/models');
    return response.data;
  }

  async getProviders(): Promise<OpenRouterProvider[]> {
    const response = await this.request('/providers');
    return response.data;
  }

  async getProvidersForModel(modelId: string): Promise<OpenRouterProvider[]> {
    const allProviders = await this.getProviders();
    return allProviders.filter(provider => 
      provider.name.toLowerCase().includes(modelId.toLowerCase().split('-')[0])
    );
  }

  async chat(request: OpenRouterChatRequest): Promise<OpenRouterChatResponse> {
    return await this.request('/chat/completions', {
      method: 'POST',
      data: request,
    });
  }

  async streamChat(request: OpenRouterChatRequest, onChunk: (chunk: string) => void): Promise<void> {
    const response = await fetch(`${OPENROUTER_API_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://localhost:3000',
        'X-Title': 'AI Chat Platform',
      },
      body: JSON.stringify({
        ...request,
        stream: true,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('No reader available');
    }

    const decoder = new TextDecoder();
    let buffer = '';

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') {
              return;
            }
            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices[0]?.delta?.content;
              if (content) {
                onChunk(content);
              }
            } catch (e) {
              // Ignore parse errors
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }
  }
}

// Factory function to create OpenRouter API instance
export function createOpenRouterAPI(apiKey: string): OpenRouterAPI {
  return new OpenRouterAPI(apiKey);
}

// Environment variable helper
export function getOpenRouterAPIKey(): string {
  // First try environment variable (from .env.local)
  if (process.env.OPENROUTER_API_KEY) {
    return process.env.OPENROUTER_API_KEY;
  }
  
  // Fallback to localStorage (client-side)
  if (typeof window !== 'undefined') {
    return localStorage.getItem('openrouter_api_key') || '';
  }
  
  return '';
}