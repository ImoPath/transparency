import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { Project } from '@/app/types/project';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;

    // Fetch project by project_id
    const projects = await sql`
      SELECT 
        id,
        project_id,
        name,
        description,
        sector,
        implementing_agency,
        county,
        constituency,
        latitude,
        longitude,
        allocated_amount_kes,
        disbursed_amount_kes,
        budget_source,
        start_date,
        expected_completion_date,
        last_updated,
        percentage_complete,
        status,
        latest_update_summary,
        feedback_enabled,
        complaints_received,
        common_feedback,
        created_at,
        updated_at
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

    const p = projects[0];

    // Fetch data sources for this project
    const dataSources = await sql`
      SELECT 
        project_id,
        source_type,
        retrieved_from,
        verification_status,
        last_synced,
        links
      FROM project_data_sources
      WHERE project_id = ${projectId}
      ORDER BY id
    `;

    // Map database structure to Project type
    const mappedProject: Project = {
      project_id: p.project_id,
      name: p.name,
      description: p.description || '',
      sector: p.sector || '',
      implementing_agency: p.implementing_agency || '',
      location: {
        county: p.county || '',
        constituency: p.constituency || '',
        geocoordinates: {
          lat: p.latitude || 0,
          lng: p.longitude || 0,
        },
      },
      budget: {
        allocated_amount_kes: Number(p.allocated_amount_kes) || 0,
        disbursed_amount_kes: Number(p.disbursed_amount_kes) || 0,
        source: p.budget_source || '',
      },
      timeline: {
        start_date: p.start_date ? new Date(p.start_date).toISOString().split('T')[0] : '',
        expected_completion_date: p.expected_completion_date
          ? new Date(p.expected_completion_date).toISOString().split('T')[0]
          : '',
        last_updated: p.last_updated
          ? new Date(p.last_updated).toISOString().split('T')[0]
          : '',
      },
      progress: {
        percentage_complete: Number(p.percentage_complete) || 0,
        status: (p.status as Project['progress']['status']) || 'Not Started',
        latest_update_summary: p.latest_update_summary || '',
      },
      public_engagement: {
        feedback_enabled: p.feedback_enabled || false,
        complaints_received: p.complaints_received || 0,
        common_feedback: p.common_feedback || '',
      },
      data_sources: dataSources.map((ds: any) => {
        // Parse links - could be JSON string, array, or null
        let parsedLinks: string[] = [];
        if (ds.links) {
          if (typeof ds.links === 'string') {
            try {
              parsedLinks = JSON.parse(ds.links);
            } catch {
              // If not JSON, try splitting by comma
              parsedLinks = ds.links.split(',').map((link: string) => link.trim()).filter(Boolean);
            }
          } else if (Array.isArray(ds.links)) {
            parsedLinks = ds.links;
          }
        }
        
        return {
          type: ds.source_type,
          retrieved_from: ds.retrieved_from,
          verification_status: ds.verification_status,
          last_synced: ds.last_synced ? new Date(ds.last_synced).toISOString() : '',
          links: parsedLinks.length > 0 ? parsedLinks : undefined,
        };
      }),
    };

    return NextResponse.json({
      status: 200,
      msg: 'Success',
      data: mappedProject,
    });
  } catch (error: any) {
    console.error('Error fetching project:', error);
    return NextResponse.json(
      {
        status: 500,
        msg: 'Failed to fetch project',
        error: error.message,
      },
      { status: 500 }
    );
  }
}

