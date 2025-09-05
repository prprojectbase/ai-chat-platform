import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { apiKey } = await request.json();

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key is required' },
        { status: 400 }
      );
    }

    // Update the environment variable for the current process
    process.env.OPENROUTER_API_KEY = apiKey;

    // For this demo, we'll just return success
    // In production, you might want to use a database or secure storage
    console.log('API key updated in environment variable');

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error saving API key:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to save API key' },
      { status: 500 }
    );
  }
}