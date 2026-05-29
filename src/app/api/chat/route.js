import { NextResponse } from "next/server";
import { chatbotReply } from "@/lib/ai/landingChatbot";

export async function POST(request) {
    try {
        const { questionFromUser } = await request.json();

        if(!questionFromUser || !Array.isArray(questionFromUser)  ) {
            return NextResponse.json({ error: 'Invalid question format or missing question' }, { status: 400 });
        }
        // Limit the number of messages sent to the chatbot to the last 6 messages
        const limitedMessages = questionFromUser.slice(-6);
        const reply = await chatbotReply(limitedMessages);

        return NextResponse.json({ reply });
    } catch (error) {
        console.error('Error processing chatbot request:', error.message);
        return NextResponse.json({ error: 'An error occurred while processing your request' }, { status: 500 });
    }
}