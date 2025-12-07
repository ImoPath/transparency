import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const body = await request.json();
    const { messages } = body;

    // Fetch the specific project
    const projects = await sql`
      SELECT 
        project_id,
        name,
        description,
        sector,
        implementing_agency,
        county,
        constituency,
        allocated_amount_kes,
        disbursed_amount_kes,
        budget_source,
        start_date,
        expected_completion_date,
        last_updated,
        percentage_complete,
        status,
        latest_update_summary
      FROM projects
      WHERE project_id = ${projectId}
      LIMIT 1
    `;

    if (projects.length === 0) {
      return NextResponse.json(
        {
          status: 404,
          msg: 'Project not found',
        },
        { status: 404 }
      );
    }

    const project = projects[0];

    // Format project data for context
    const projectContext = `
Project Information:
- Name: ${project.name}
- Description: ${project.description || 'N/A'}
- Sector: ${project.sector || 'N/A'}
- Implementing Agency: ${project.implementing_agency || 'N/A'}
- Location: ${project.constituency || 'N/A'}, ${project.county || 'N/A'}
- Budget: Allocated: ${project.allocated_amount_kes ? new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(Number(project.allocated_amount_kes)) : 'N/A'}, Disbursed: ${project.disbursed_amount_kes ? new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(Number(project.disbursed_amount_kes)) : 'N/A'}
- Status: ${project.status || 'N/A'}
- Progress: ${project.percentage_complete || 0}% complete
- Latest Update: ${project.latest_update_summary || 'N/A'}
- Start Date: ${project.start_date ? new Date(project.start_date).toLocaleDateString() : 'N/A'}
- Expected Completion: ${project.expected_completion_date ? new Date(project.expected_completion_date).toLocaleDateString() : 'N/A'}
- Last Updated: ${project.last_updated ? new Date(project.last_updated).toLocaleDateString() : 'N/A'}
`;

    // Simple AI response (you can replace this with actual AI integration)
    const lastMessage = messages[messages.length - 1]?.content || '';
    
    // Generate a contextual response based on the project data
    let response = `I can help you with information about "${project.name}". `;
    
    if (lastMessage.toLowerCase().includes('budget') || lastMessage.toLowerCase().includes('cost') || lastMessage.toLowerCase().includes('money')) {
      response += `The project has an allocated budget of ${project.allocated_amount_kes ? new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(Number(project.allocated_amount_kes)) : 'N/A'} and ${project.disbursed_amount_kes ? new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(Number(project.disbursed_amount_kes)) : 'N/A'} has been disbursed so far.`;
    } else if (lastMessage.toLowerCase().includes('status') || lastMessage.toLowerCase().includes('progress')) {
      response += `The project is currently ${project.status || 'N/A'} with ${project.percentage_complete || 0}% completion. ${project.latest_update_summary || ''}`;
    } else if (lastMessage.toLowerCase().includes('location') || lastMessage.toLowerCase().includes('where')) {
      response += `This project is located in ${project.constituency || 'N/A'}, ${project.county || 'N/A'}.`;
    } else if (lastMessage.toLowerCase().includes('when') || lastMessage.toLowerCase().includes('date') || lastMessage.toLowerCase().includes('timeline')) {
      response += `The project started on ${project.start_date ? new Date(project.start_date).toLocaleDateString() : 'N/A'} and is expected to be completed by ${project.expected_completion_date ? new Date(project.expected_completion_date).toLocaleDateString() : 'N/A'}.`;
    } else {
      response += `Here's what I know about this project: ${project.description || 'No description available'}. The project is being implemented by ${project.implementing_agency || 'N/A'} in the ${project.sector || 'N/A'} sector. What specific information would you like to know more about?`;
    }

    return NextResponse.json({
      status: 200,
      msg: 'Success',
      data: {
        content: response,
        projectContext,
      },
    });
  } catch (error: any) {
    console.error('Error in project chat:', error);
    return NextResponse.json(
      {
        status: 500,
        msg: 'Failed to process chat message',
        error: error.message,
      },
      { status: 500 }
    );
  }
}

