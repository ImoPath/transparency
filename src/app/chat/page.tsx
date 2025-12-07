"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import PageContainer from '@/app/components/container/PageContainer';
import { Box, Container, CircularProgress, Typography, Alert, IconButton } from '@mui/material';
import ChatView from '@/app/components/browse/ChatView';
import { Project } from '@/app/types/project';
import { IconArrowLeft } from '@tabler/icons-react';
import Link from 'next/link';

export default function ChatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const initialPrompt = searchParams.get('prompt');

  // Fetch all projects from API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/projects');
        const data = await response.json();
        
        if (data.status === 200 && data.data) {
          setProjects(data.data);
        } else {
          throw new Error(data.msg || 'Failed to fetch projects');
        }
      } catch (err: any) {
        console.error('Error fetching projects:', err);
        setError(err.message || 'Failed to load projects. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <PageContainer
        title="Chat with AI Assistant"
        description="Ask questions about government projects"
      >
        <Container maxWidth="lg" sx={{ py: 3, minHeight: 'calc(100vh - 100px)' }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '400px',
            }}
          >
            <CircularProgress />
            <Typography variant="body1" sx={{ mt: 2 }}>
              Loading projects...
            </Typography>
          </Box>
        </Container>
      </PageContainer>
    );
  }

  // Show error state
  if (error) {
    return (
      <PageContainer
        title="Chat with AI Assistant"
        description="Ask questions about government projects"
      >
        <Container maxWidth="lg" sx={{ py: 3, minHeight: 'calc(100vh - 100px)' }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <IconButton>
              <IconArrowLeft />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Back to Home
              </Typography>
            </IconButton>
          </Link>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer
      title="Chat with AI Assistant"
      description="Ask questions about government projects"
    >
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: (theme) => theme.palette.mode === 'dark' ? theme.palette.grey[900] : theme.palette.grey[50],
        }}
      >
        {/* Header */}
        <Box
          sx={{
            p: 2,
            borderBottom: 1,
            borderColor: 'divider',
            backgroundColor: (theme) => theme.palette.background.paper,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <IconButton size="small" aria-label="Back to home">
                <IconArrowLeft size={20} />
              </IconButton>
            </Link>
            <Typography variant="h6" fontWeight={600}>
              Project Assistant
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Link href="/browse" style={{ textDecoration: 'none' }}>
              <Typography 
                variant="body1" 
                sx={{ 
                  color: 'success.main', 
                  fontWeight: 600,
                  fontSize: '1rem',
                  px: 1.5,
                  py: 0.5,
                  border: '1px solid',
                  borderRadius: 1,
                  '&:hover': { 
                    backgroundColor: 'success.light',
                    color: 'success.dark',
                    textDecoration: 'none',
                  },
                  transition: 'all 0.2s ease-in-out',
                }}
              >
                Browse Projects
              </Typography>
            </Link>
            <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
              {projects.length} projects available
            </Typography>
          </Box>
        </Box>

        {/* Chat Container - Takes full remaining height */}
        <Box
          sx={{
            flex: 1,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            minHeight: 0, // Important for flex children to shrink
          }}
        >
          <ChatView projects={projects} initialPrompt={initialPrompt || undefined} />
        </Box>
      </Box>
    </PageContainer>
  );
}

ChatPage.layout = "Blank";

