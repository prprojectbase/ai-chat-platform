import { NextRequest, NextResponse } from 'next/server';
import { createOpenRouterAPI } from '@/lib/openrouter';

export async function GET(request: NextRequest) {
  try {
    // Get API key from localStorage or environment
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

    const openrouter = createOpenRouterAPI(apiKey);
    const models = await openrouter.getModels();

    return NextResponse.json({ models });
  } catch (error: any) {
    console.error('Error fetching models:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch models' },
      { status: 500 }
    );
  }
}