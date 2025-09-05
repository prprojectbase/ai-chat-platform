import { NextRequest, NextResponse } from 'next/server';
import { createOpenRouterAPI, getOpenRouterAPIKey } from '@/lib/openrouter';

export async function GET(request: NextRequest) {
  try {
    const apiKey = getOpenRouterAPIKey();
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenRouter API key not configured' },
        { status: 500 }
      );
    }

    const openrouter = createOpenRouterAPI(apiKey);
    const providers = await openrouter.getProviders();

    return NextResponse.json({ providers });
  } catch (error: any) {
    console.error('Error fetching providers:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch providers' },
      { status: 500 }
    );
  }
}