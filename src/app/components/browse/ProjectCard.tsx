"use client";

import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Stack,
  Divider,
} from '@mui/material';
import { IconMapPin, IconCurrencyDollar } from '@tabler/icons-react';
import { useTheme } from '@mui/material/styles';
import { Project, ProjectCardProps } from '@/app/types/project';

// Format date consistently to avoid hydration issues
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[date.getMonth()];
  const day = date.getDate();
  return `${month} ${day}, ${year}`;
};

// Map new status values to display-friendly values
const getDisplayStatus = (status: Project['progress']['status']): 'ongoing' | 'completed' | 'planned' => {
  switch (status) {
    case 'On Track':
    case 'Delayed':
    case 'At Risk':
      return 'ongoing';
    case 'Completed':
      return 'completed';
    case 'Not Started':
      return 'planned';
    default:
      return 'ongoing';
  }
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const theme = useTheme();
  const displayStatus = getDisplayStatus(project.progress.status);

  const getStatusColor = (status: 'ongoing' | 'completed' | 'planned') => {
    switch (status) {
      case 'ongoing':
        return 'warning';
      case 'completed':
        return 'success';
      case 'planned':
        return 'info';
      default:
        return 'default';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        '&:hover': onClick
          ? {
              transform: 'translateY(-4px)',
              boxShadow: theme.shadows[8],
            }
          : {},
        mb: 2,
      }}
      onClick={() => onClick?.(project)}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
          <Typography variant="h6" fontWeight={600} sx={{ flex: 1 }}>
            {project.name}
          </Typography>
          <Chip
            label={project.progress.status}
            color={getStatusColor(displayStatus) as any}
            size="small"
          />
        </Stack>

        <Typography variant="body2" color="text.secondary" mb={2} sx={{ minHeight: 40 }}>
          {project.description}
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        <Stack spacing={1.5}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconMapPin size={16} color={theme.palette.text.secondary} />
            <Typography variant="body2" color="text.secondary">
              {project.location.constituency}, {project.location.county}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconCurrencyDollar size={16} color={theme.palette.text.secondary} />
            <Typography variant="body2" color="text.secondary">
              Budget: {formatCurrency(project.budget.allocated_amount_kes)}
            </Typography>
          </Box>

          {displayStatus === 'ongoing' && (
            <Box>
              <Stack direction="row" justifyContent="space-between" mb={0.5}>
                <Typography variant="caption" color="text.secondary">
                  Progress
                </Typography>
                <Typography variant="caption" fontWeight={600}>
                  {project.progress.percentage_complete}%
                </Typography>
              </Stack>
              <Box
                sx={{
                  width: '100%',
                  height: 6,
                  backgroundColor: theme.palette.grey[200],
                  borderRadius: 1,
                  overflow: 'hidden',
                }}
              >
                <Box
                  sx={{
                    width: `${project.progress.percentage_complete}%`,
                    height: '100%',
                    backgroundColor: theme.palette.success.main,
                    transition: 'width 0.3s ease',
                  }}
                />
              </Box>
            </Box>
          )}

          <Typography variant="caption" color="text.secondary">
            Started: {formatDate(project.timeline.start_date)}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;

