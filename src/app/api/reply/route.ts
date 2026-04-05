import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { reviewText, rating } = await req.json();

    // Simulate OpenAI API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    let replyText = "";
    
    if (rating <= 3) {
      replyText = `Hi there, I am so sorry to hear about your negative experience. This is certainly not the standard we strive for at our company. We would love the opportunity to make this right. Please reach out to us at support@example.com with your contact details so our management team can assist you directly.`;
    } else {
      replyText = `Hi there, thank you so much for the wonderful review! We are thrilled to hear you had a great experience with us. We look forward to serving you again soon.`;
    }

    return NextResponse.json({ reply: replyText });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate reply" }, { status: 500 });
  }
}
