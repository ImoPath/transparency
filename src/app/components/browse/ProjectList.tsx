"use client";

import React from 'react';
import { Box, Typography, Stack, CircularProgress } from '@mui/material';
import ProjectCard from './ProjectCard';
import { useTheme } from '@mui/material/styles';
import { Project, ProjectListProps } from '@/app/types/project';

const ProjectList: React.FC<ProjectListProps> = ({
  projects,
  onProjectClick,
  selectedProjectId,
}) => {
  const theme = useTheme();

  if (projects.length === 0) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          p: 4,
        }}
      >
        <Typography variant="h6" color="text.secondary" mb={1}>
          No projects found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try adjusting your filters or search terms
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        height: '100%',
        overflowY: 'auto',
        p: 2,
        backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[900] : theme.palette.grey[50],
        borderRadius: 2,
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight={600}>
          Projects ({projects.length})
        </Typography>
      </Stack>

      <Stack spacing={0}>
        {projects.map((project) => (
          <Box
            key={project.project_id}
            sx={{
              opacity: selectedProjectId && selectedProjectId !== project.project_id ? 0.6 : 1,
              transition: 'opacity 0.2s ease',
            }}
          >
            <ProjectCard
              project={project}
              onClick={onProjectClick}
            />
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default ProjectList;

