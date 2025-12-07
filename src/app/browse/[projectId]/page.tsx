"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Container,
  CircularProgress,
  Alert,
  Typography,
  Paper,
  Tabs,
  Tab,
  Stack,
  useTheme,
} from '@mui/material';
import PageContainer from '@/app/components/container/PageContainer';
import { Project } from '@/app/types/project';
import ProjectDetail from '@/app/components/project/ProjectDetail';
import ProjectChat from '@/app/components/project/ProjectChat';
import FeedbackForm from '@/app/components/project/FeedbackForm';
import { IconInfoCircle, IconMessageCircle, IconMessagePlus } from '@tabler/icons-react';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`project-tabpanel-${index}`}
      aria-labelledby={`project-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const theme = useTheme();
  const projectId = params?.projectId as string;
  
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const fetchProject = async () => {
      if (!projectId) return;

      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`/api/projects/${projectId}`);
        const data = await response.json();
        
        if (data.status === 200 && data.data) {
          setProject(data.data);
        } else {
          throw new Error(data.msg || 'Failed to fetch project');
        }
      } catch (err: any) {
        console.error('Error fetching project:', err);
        setError(err.message || 'Failed to load project. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  if (loading) {
    return (
      <PageContainer
        title="Project Details"
        description="View detailed information about the project"
      >
        <Container maxWidth={false} sx={{ py: 3, minHeight: 'calc(100vh - 100px)' }}>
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
              Loading project details...
            </Typography>
          </Box>
        </Container>
      </PageContainer>
    );
  }

  if (error || !project) {
    return (
      <PageContainer
        title="Project Details"
        description="View detailed information about the project"
      >
        <Container maxWidth={false} sx={{ py: 3, minHeight: 'calc(100vh - 100px)' }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {error || 'Project not found'}
          </Alert>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer
      title={project.name}
      description="View detailed information about the project"
    >
      <Container maxWidth={false} sx={{ py: 3, minHeight: 'calc(100vh - 100px)' }}>
        <Paper elevation={1} sx={{ p: 3 }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            aria-label="project detail tabs"
            sx={{ 
              borderBottom: 1, 
              borderColor: 'divider', 
              mb: 3,
              '& .MuiTab-root': {
                color: '#000',
                '&.Mui-selected': {
                  color: '#000',
                },
              },
              '& .MuiTabs-indicator': {
                backgroundColor: theme.palette.error.main,
              },
            }}
          >
            <Tab
              icon={<IconInfoCircle size={20} />}
              iconPosition="start"
              label="Project Details"
              id="project-tab-0"
              aria-controls="project-tabpanel-0"
            />
            <Tab
              icon={<IconMessageCircle size={20} />}
              iconPosition="start"
              label="Chat"
              id="project-tab-1"
              aria-controls="project-tabpanel-1"
            />
            <Tab
              icon={<IconMessagePlus size={20} />}
              iconPosition="start"
              label="Feedback"
              id="project-tab-2"
              aria-controls="project-tabpanel-2"
            />
          </Tabs>

          <TabPanel value={activeTab} index={0}>
            <ProjectDetail project={project} />
          </TabPanel>

          <TabPanel value={activeTab} index={1}>
            <ProjectChat projectId={project.project_id} projectName={project.name} />
          </TabPanel>

          <TabPanel value={activeTab} index={2}>
            <FeedbackForm projectId={project.project_id} projectName={project.name} />
          </TabPanel>
        </Paper>
      </Container>
    </PageContainer>
  );
}

ProjectDetailPage.layout = "Blank";

