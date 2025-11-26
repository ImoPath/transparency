import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(
  request: Request,
  { params }: { params: { projectId: string } }
) {
  try {
    const { projectId } = params;

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        {
          status: 500,
          msg: 'RESEND_API_KEY is not configured',
        },
        { status: 500 }
      );
    }

    if (!process.env.ADMIN_EMAIL) {
      return NextResponse.json(
        {
          status: 500,
          msg: 'ADMIN_EMAIL is not configured',
        },
        { status: 500 }
      );
    }

    // Parse form data
    const formData = await request.formData();
    const subject = formData.get('subject') as string;
    const feedback = formData.get('feedback') as string;
    const projectName = formData.get('projectName') as string;

    if (!feedback || !feedback.trim()) {
      return NextResponse.json(
        {
          status: 400,
          msg: 'Feedback is required',
        },
        { status: 400 }
      );
    }

    // Get all files from form data
    const files: File[] = [];
    const fileEntries = Array.from(formData.entries()).filter(
      ([key]) => key.startsWith('file_')
    );

    for (const [, file] of fileEntries) {
      if (file instanceof File) {
        files.push(file);
      }
    }

    // Prepare email attachments
    const attachments = await Promise.all(
      files.map(async (file) => {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        return {
          filename: file.name,
          content: buffer,
        };
      })
    );

    // Format file list for email body
    const fileList = files.length > 0
      ? files.map((file) => `- ${escapeHtml(file.name)} (${formatFileSize(file.size)})`).join('\n')
      : 'None';

    // Escape HTML to prevent XSS
    const escapedProjectId = escapeHtml(projectId);
    const escapedProjectName = escapeHtml(projectName || 'N/A');
    const escapedSubject = subject ? escapeHtml(subject) : '';
    const escapedFeedback = escapeHtml(feedback);

    // Create email HTML content
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background-color: #5d87ff;
              color: white;
              padding: 20px;
              border-radius: 8px 8px 0 0;
            }
            .content {
              background-color: #f9f9f9;
              padding: 20px;
              border: 1px solid #e0e0e0;
              border-top: none;
            }
            .section {
              margin-bottom: 20px;
            }
            .label {
              font-weight: bold;
              color: #555;
              margin-bottom: 5px;
              display: block;
            }
            .value {
              background-color: white;
              padding: 12px;
              border-radius: 4px;
              border: 1px solid #e0e0e0;
              white-space: pre-wrap;
            }
            .footer {
              margin-top: 20px;
              padding-top: 20px;
              border-top: 1px solid #e0e0e0;
              font-size: 12px;
              color: #666;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h2 style="margin: 0;">New Project Feedback Received</h2>
          </div>
          <div class="content">
            <div class="section">
              <span class="label">Project ID:</span>
              <div class="value">${escapedProjectId}</div>
            </div>
            <div class="section">
              <span class="label">Project Name:</span>
              <div class="value">${escapedProjectName}</div>
            </div>
            ${escapedSubject ? `
            <div class="section">
              <span class="label">Subject:</span>
              <div class="value">${escapedSubject}</div>
            </div>
            ` : ''}
            <div class="section">
              <span class="label">Feedback:</span>
              <div class="value">${escapedFeedback}</div>
            </div>
            <div class="section">
              <span class="label">Attachments (${files.length}):</span>
              <div class="value">${fileList}</div>
            </div>
            <div class="footer">
              <p>This feedback was submitted through the project feedback form.</p>
              <p>Submitted at: ${new Date().toLocaleString()}</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Determine "from" email - use configured email or default
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Project Feedback <onboarding@resend.dev>';

    console.log('Attempting to send email...');
    console.log('From:', fromEmail);
    console.log('To:', process.env.ADMIN_EMAIL);
    console.log('Subject:', subject ? `Project Feedback: ${subject} - ${projectName}` : `Project Feedback: ${projectName}`);
    console.log('Attachments:', attachments.length);

    // Send email using Resend
    let emailResult;
    try {
      emailResult = await resend.emails.send({
        from: fromEmail,
        to: process.env.ADMIN_EMAIL,
        subject: subject
          ? `Project Feedback: ${subject} - ${projectName}`
          : `Project Feedback: ${projectName}`,
        html: emailHtml,
        attachments: attachments.length > 0 ? attachments : undefined,
      });

      console.log('Resend API response:', JSON.stringify(emailResult, null, 2));
    } catch (sendError: any) {
      console.error('Error sending email with Resend:', sendError);
      return NextResponse.json(
        {
          status: 500,
          msg: 'Failed to send email',
          error: sendError.message || 'Unknown error occurred while sending email',
        },
        { status: 500 }
      );
    }

    if (emailResult.error) {
      console.error('Resend API error:', emailResult.error);
      return NextResponse.json(
        {
          status: 500,
          msg: 'Failed to send email',
          error: emailResult.error.message || 'Unknown Resend API error',
        },
        { status: 500 }
      );
    }

    console.log('Email sent successfully. Email ID:', emailResult.data?.id);

    return NextResponse.json({
      status: 200,
      msg: 'Feedback submitted successfully',
      data: {
        emailId: emailResult.data?.id,
        projectId,
      },
    });
  } catch (error: any) {
    console.error('Error processing feedback:', error);
    return NextResponse.json(
      {
        status: 500,
        msg: 'Failed to process feedback',
        error: error.message || 'Unknown error',
      },
      { status: 500 }
    );
  }
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

function escapeHtml(text: string): string {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

