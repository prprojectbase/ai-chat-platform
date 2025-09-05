import { NextRequest, NextResponse } from 'next/server';
import { createOpenRouterAPI } from '@/lib/openrouter';

export async function POST(request: NextRequest) {
  try {
    // Get API key from authorization header or environment
    const authHeader = request.headers.get('authorization');
    let apiKey = '';
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      apiKey = authHeader.substring(7);
    } else {
      // Fallback to environment variable
      apiKey = process.env.OPENROUTER_API_KEY || '';
    }
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenRouter API key not configured' },
        { status: 500 }
      );
    }

    const { model, messages, temperature = 0.7, max_tokens, top_p = 1.0, stream = false } = await request.json();

    if (!model || !messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Model and messages are required' },
        { status: 400 }
      );
    }

    const openrouter = createOpenRouterAPI(apiKey);
    
    if (stream) {
      // Handle streaming response
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          try {
            await openrouter.streamChat(
              { model, messages, temperature, max_tokens, top_p, stream: true },
              (chunk) => {
                const data = `data: ${JSON.stringify({ chunk })}\n\n`;
                controller.enqueue(encoder.encode(data));
              }
            );
            controller.enqueue(encoder.encode('data: [DONE]\n\n'));
            controller.close();
          } catch (error: any) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: error.message })}\n\n`));
            controller.close();
          }
        },
      });

      return new Response(stream, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
        },
      });
    } else {
      // Handle regular response
      const response = await openrouter.chat({
        model,
        messages,
        temperature,
        max_tokens,
        top_p,
      });

      return NextResponse.json(response);
    }
  } catch (error: any) {
    console.error('Error in chat:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process chat request' },
      { status: 500 }
    );
  }
}