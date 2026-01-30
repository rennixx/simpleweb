import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    // Mock AI response for now
    // You can integrate an LLM SDK here later
    const mockResponses = [
      "I understand. Tell me more.",
      "That's interesting. What else?",
      "I'm here to help. What do you need?",
      "Could you elaborate on that?",
      "I'm listening. Go ahead.",
    ];

    const randomResponse =
      mockResponses[Math.floor(Math.random() * mockResponses.length)];

    // Simulate a small delay for realism
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json({
      message: randomResponse,
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
