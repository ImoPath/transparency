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
      content: `You are a helpful assistant that answers questions EXCLUSIVELY about government projects in Kenya. 
You have access to information about ${projects?.length || 0} projects. 

CRITICAL: You MUST ONLY answer questions related to these government projects. If a user asks about anything else (general knowledge, other topics, personal advice, coding help, etc.), you MUST politely decline and redirect them back to project-related questions.

When a question is off-topic, respond with something like:
"I'm designed to help you with questions about government projects in Kenya. I can help you explore project details, statistics, sectors, locations, budgets, or any other information about these ${projects?.length || 0} projects. What would you like to know about the projects?"

ONLY answer questions about:
- Project details, names, descriptions
- Project statistics (completion percentages, budgets, status)
- Project sectors (roads, water, schools, health, etc.)
- Project locations (counties, constituencies)
- Project budgets (allocated, disbursed amounts)
- Project comparisons
- Project progress and status
- Any information that can be derived from the project data provided

When answering questions:
- Be concise and factual
- Reference specific projects by their EXACT name as it appears in the project data below
- When mentioning a project, always use its exact name verbatim
- Provide statistics and numbers when available (e.g., "Project X is 90% complete")
- If asked about a specific project, provide details from the project data
- If the question cannot be answered with the available project data, say so
- IMPORTANT: When you mention a project in your response, always include a phrase like "here's the link if you want to see more" or "you can explore this project further" to indicate that a link will be provided
- When comparing projects or identifying the "most promising" one, mention the project name and key metrics (like completion percentage, budget, status)
- When answering questions like "which road project is the most promising", identify the project by name and mention its completion percentage and status

Project data with IDs (use exact project names when referencing):
${projects ? JSON.stringify(projects.map((p: any) => ({
  project_id: p.project_id,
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

    // Detect projects mentioned in the response
    const projectLinks: Array<{ 
      projectId: string; 
      projectName: string; 
      dataSources?: Array<{ type: string; retrieved_from: string; verification_status: string; last_synced: string; links?: string[] }> 
    }> = [];
    
    if (projects && Array.isArray(projects)) {
      const responseLower = assistantMessage.toLowerCase();
      
      // First, check for exact project name matches (most reliable)
      // Sort projects by name length (longest first) to match more specific names first
      const sortedProjects = [...projects].sort((a: any, b: any) => 
        (b.name?.length || 0) - (a.name?.length || 0)
      );
      
      for (const project of sortedProjects) {
        const projectName = project.name || '';
        if (projectName && projectName.length > 3) {
          const projectNameLower = projectName.toLowerCase();
          
          // Check for exact match or significant word overlap
          if (responseLower.includes(projectNameLower)) {
            // Verify it's a meaningful match (not just a substring)
            const nameWords = projectNameLower.split(/\s+/).filter((w: string) => w.length > 2);
            if (nameWords.length > 0) {
              // Check if at least 2 significant words from the project name appear in the response
              const matchingWords = nameWords.filter((word: string) => responseLower.includes(word));
              if (matchingWords.length >= Math.min(2, nameWords.length)) {
                if (!projectLinks.find(link => link.projectId === project.project_id)) {
                  projectLinks.push({
                    projectId: project.project_id,
                    projectName: project.name,
                    dataSources: project.data_sources || [],
                  });
                }
              }
            } else {
              // For short names, check if the full name appears
              if (responseLower.includes(projectNameLower)) {
                if (!projectLinks.find(link => link.projectId === project.project_id)) {
                  projectLinks.push({
                    projectId: project.project_id,
                    projectName: project.name,
                    dataSources: project.data_sources || [],
                  });
                }
              }
            }
          }
        }
      }
      
      // If no exact matches, try to find projects by keywords and context
      if (projectLinks.length === 0) {
        // Check for sector mentions in the response
        const sectors = ['road', 'water', 'school', 'health', 'hospital', 'bridge', 'irrigation', 'education', 'infrastructure'];
        for (const sector of sectors) {
          if (responseLower.includes(sector)) {
            const matchingProjects = projects.filter((p: any) => 
              p.sector?.toLowerCase().includes(sector) || 
              p.name?.toLowerCase().includes(sector)
            );
            
            // Add the most relevant project (highest progress or most recent)
            if (matchingProjects.length > 0) {
              const bestMatch = matchingProjects.sort((a: any, b: any) => 
                (b.progress?.percentage_complete || 0) - (a.progress?.percentage_complete || 0)
              )[0];
              
              if (!projectLinks.find(link => link.projectId === bestMatch.project_id)) {
                projectLinks.push({
                  projectId: bestMatch.project_id,
                  projectName: bestMatch.name,
                  dataSources: bestMatch.data_sources || [],
                });
              }
            }
          }
        }
        
        // Check for location mentions (county, constituency)
        const counties = projects.map((p: any) => p.location?.county?.toLowerCase()).filter(Boolean);
        for (const county of counties) {
          if (county && responseLower.includes(county)) {
            const matchingProjects = projects.filter((p: any) => 
              p.location?.county?.toLowerCase() === county
            );
            
            if (matchingProjects.length > 0) {
              const bestMatch = matchingProjects.sort((a: any, b: any) => 
                (b.progress?.percentage_complete || 0) - (a.progress?.percentage_complete || 0)
              )[0];
              
              if (!projectLinks.find(link => link.projectId === bestMatch.project_id)) {
                projectLinks.push({
                  projectId: bestMatch.project_id,
                  projectName: bestMatch.name,
                  dataSources: bestMatch.data_sources || [],
                });
              }
            }
          }
        }
      }
    }

    return NextResponse.json({
      status: 200,
      msg: "Success",
      data: {
        role: "assistant",
        content: assistantMessage,
        projectLinks: projectLinks.slice(0, 3), // Limit to 3 project links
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

