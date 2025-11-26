import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: Request) {
  try {
    const { messages, projects } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        {
          status: 400,
          msg: "Invalid request. Messages array is required.",
        },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          status: 500,
          msg: "OpenAI API key is not configured.",
        },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    // Create a system message with project context
    const systemMessage = {
      role: "system" as const,
      content: `You are a helpful assistant that answers questions about government projects in Kenya. 
You have access to information about ${projects?.length || 0} projects. 

When answering questions:
- Be concise and factual
- Reference specific projects when relevant
- Provide statistics and numbers when available
- If asked about a specific project, provide details from the project data
- If the question cannot be answered with the available project data, say so

Project data summary:
${projects ? JSON.stringify(projects.map((p: any) => ({
  name: p.name,
  sector: p.sector,
  county: p.location?.county,
  status: p.progress?.status,
  allocated: p.budget?.allocated_amount_kes,
  disbursed: p.budget?.disbursed_amount_kes,
  progress: p.progress?.percentage_complete,
})), null, 2) : 'No projects available'}`,
    };

    // Prepare messages for OpenAI
    const openaiMessages = [
      systemMessage,
      ...messages.map((msg: any) => ({
        role: msg.role,
        content: msg.content,
      })),
    ];

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: openaiMessages as any,
      temperature: 0.7,
      max_tokens: 500,
    });

    const assistantMessage = completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";

    return NextResponse.json({
      status: 200,
      msg: "Success",
      data: {
        role: "assistant",
        content: assistantMessage,
      },
    });
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    return NextResponse.json(
      {
        status: 500,
        msg: "Failed to get response from AI",
        error: error.message || "Unknown error",
      },
      { status: 500 }
    );
  }
}

