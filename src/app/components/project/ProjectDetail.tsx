"use client";

import React from 'react';
import {
  Box,
  Grid,
  Typography,
  Paper,
  Stack,
  Chip,
  Divider,
  LinearProgress,
  Card,
  CardContent,
  Link,
} from '@mui/material';
import {
  IconMapPin,
  IconCurrencyDollar,
  IconCalendar,
  IconBuilding,
  IconTrendingUp,
  IconInfoCircle,
  IconFileText,
  IconCheck,
} from '@tabler/icons-react';
import { useTheme } from '@mui/material/styles';
import { Project } from '@/app/types/project';

interface ProjectDetailProps {
  project: Project;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project }) => {
  const theme = useTheme();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: Project['progress']['status']) => {
    switch (status) {
      case 'On Track':
        return 'success';
      case 'Delayed':
        return 'warning';
      case 'At Risk':
        return 'error';
      case 'Completed':
        return 'info';
      case 'Not Started':
        return 'default';
      default:
        return 'default';
    }
  };

  const budgetUtilization = project.budget.allocated_amount_kes > 0
    ? (project.budget.disbursed_amount_kes / project.budget.allocated_amount_kes) * 100
    : 0;

  return (
    <Box>
      {/* Header Section */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, backgroundColor: '#000', color: 'white' }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box>
            <Typography variant="h4" fontWeight={700} mb={1}>
              {project.name}
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              {project.description}
            </Typography>
          </Box>
          <Chip
            label={project.progress.status}
            color={getStatusColor(project.progress.status) as any}
            sx={{ color: 'white', fontWeight: 600 }}
          />
        </Stack>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconMapPin size={18} />
            <Typography variant="body2">
              {project.location.constituency}, {project.location.county}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconBuilding size={18} />
            <Typography variant="body2">{project.sector}</Typography>
          </Box>
        </Stack>
      </Paper>

      <Grid container spacing={3}>
        {/* Left Column - Main Information */}
        <Grid size={{ xs: 12, md: 8 }}>
          {/* Progress Section */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} mb={2}>
                Project Progress
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Stack direction="row" justifyContent="space-between" mb={1}>
                    <Typography variant="body2" color="text.secondary">
                      Completion
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {project.progress.percentage_complete}%
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={project.progress.percentage_complete}
                    color="success"
                    sx={{ height: 8, borderRadius: 1 }}
                  />
                </Box>
                {project.progress.latest_update_summary && (
                  <Box>
                    <Typography variant="body2" color="text.secondary" mb={0.5}>
                      Latest Update
                    </Typography>
                    <Typography variant="body1">{project.progress.latest_update_summary}</Typography>
                  </Box>
                )}
              </Stack>
            </CardContent>
          </Card>

          {/* Budget Section */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" gap={1} mb={2}>
                <IconCurrencyDollar size={20} color={theme.palette.primary.main} />
                <Typography variant="h6" fontWeight={600}>
                  Budget Information
                </Typography>
              </Stack>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="body2" color="text.secondary" mb={0.5}>
                    Allocated Amount
                  </Typography>
                  <Typography variant="h6" fontWeight={600}>
                    {formatCurrency(project.budget.allocated_amount_kes)}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="body2" color="text.secondary" mb={0.5}>
                    Disbursed Amount
                  </Typography>
                  <Typography variant="h6" fontWeight={600} color="primary.main">
                    {formatCurrency(project.budget.disbursed_amount_kes)}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Box mt={2}>
                    <Stack direction="row" justifyContent="space-between" mb={1}>
                      <Typography variant="body2" color="text.secondary">
                        Budget Utilization
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {budgetUtilization.toFixed(1)}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={budgetUtilization}
                      color="success"
                      sx={{ height: 8, borderRadius: 1 }}
                    />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    Source: {project.budget.source}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Timeline Section */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" gap={1} mb={2}>
                <IconCalendar size={20} color={theme.palette.primary.main} />
                <Typography variant="h6" fontWeight={600}>
                  Timeline
                </Typography>
              </Stack>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Typography variant="body2" color="text.secondary" mb={0.5}>
                    Start Date
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {formatDate(project.timeline.start_date)}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Typography variant="body2" color="text.secondary" mb={0.5}>
                    Expected Completion
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {formatDate(project.timeline.expected_completion_date)}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Typography variant="body2" color="text.secondary" mb={0.5}>
                    Last Updated
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {formatDate(project.timeline.last_updated)}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Data Sources Section */}
          {project.data_sources && project.data_sources.length > 0 && (
            <Card>
              <CardContent>
                <Stack direction="row" alignItems="center" gap={1} mb={2}>
                  <IconFileText size={20} color={theme.palette.primary.main} />
                  <Typography variant="h6" fontWeight={600}>
                    Data Sources
                  </Typography>
                </Stack>
                <Stack spacing={2}>
                  {project.data_sources.map((source, index) => (
                    <Paper
                      key={index}
                      elevation={0}
                      sx={{
                        p: 2,
                        backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.grey[50],
                        borderRadius: 2,
                      }}
                    >
                      <Typography variant="subtitle2" fontWeight={600} mb={1}>
                        {source.type}
                      </Typography>
                      {source.retrieved_from && (
                        <Link
                          href={source.retrieved_from}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="body2"
                          sx={{ display: 'block', mb: 1 }}
                        >
                          {source.retrieved_from}
                        </Link>
                      )}
                      {source.links && source.links.length > 0 && (
                        <Stack spacing={0.5} sx={{ mb: 1 }}>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            Additional Links:
                          </Typography>
                          {source.links.map((linkUrl, linkIdx) => (
                            <Link
                              key={linkIdx}
                              href={linkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="body2"
                              sx={{ display: 'block', fontSize: '0.875rem' }}
                            >
                              {linkUrl}
                            </Link>
                          ))}
                        </Stack>
                      )}
                      {source.verification_status && (
                        <Stack direction="row" alignItems="center" gap={0.5} mt={1}>
                          <IconCheck size={16} color={theme.palette.success.main} />
                          <Typography variant="caption" color="text.secondary">
                            {source.verification_status}
                          </Typography>
                        </Stack>
                      )}
                      {source.last_synced && (
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                          Last synced: {new Date(source.last_synced).toLocaleString()}
                        </Typography>
                      )}
                    </Paper>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          )}
        </Grid>

        {/* Right Column - Side Information */}
        <Grid size={{ xs: 12, md: 4 }}>
          {/* Project ID */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="body2" color="text.secondary" mb={0.5}>
                Project ID
              </Typography>
              <Typography variant="body1" fontWeight={600} fontFamily="monospace">
                {project.project_id}
              </Typography>
            </CardContent>
          </Card>

          {/* Implementing Agency */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" gap={1} mb={1}>
                <IconBuilding size={18} color={theme.palette.text.secondary} />
                <Typography variant="subtitle2" color="text.secondary">
                  Implementing Agency
                </Typography>
              </Stack>
              <Typography variant="body1" fontWeight={500}>
                {project.implementing_agency}
              </Typography>
            </CardContent>
          </Card>

          {/* Location Details */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" gap={1} mb={2}>
                <IconMapPin size={18} color={theme.palette.text.secondary} />
                <Typography variant="subtitle2" color="text.secondary">
                  Location Details
                </Typography>
              </Stack>
              <Stack spacing={1}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    County
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {project.location.county}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Constituency
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {project.location.constituency}
                  </Typography>
                </Box>
                {project.location.geocoordinates.lat !== 0 && project.location.geocoordinates.lng !== 0 && (
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Coordinates
                    </Typography>
                    <Typography variant="body1" fontFamily="monospace" fontSize="0.875rem">
                      {project.location.geocoordinates.lat.toFixed(4)}, {project.location.geocoordinates.lng.toFixed(4)}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </CardContent>
          </Card>

          {/* Public Engagement */}
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" gap={1} mb={2}>
                <IconInfoCircle size={18} color={theme.palette.text.secondary} />
                <Typography variant="subtitle2" color="text.secondary">
                  Public Engagement
                </Typography>
              </Stack>
              <Stack spacing={1.5}>
                <Box>
                  <Typography variant="body2" color="text.secondary" mb={0.5}>
                    Feedback Enabled
                  </Typography>
                  <Chip
                    label={project.public_engagement.feedback_enabled ? 'Yes' : 'No'}
                    color={project.public_engagement.feedback_enabled ? 'success' : 'default'}
                    size="small"
                  />
                </Box>
                {project.public_engagement.complaints_received > 0 && (
                  <Box>
                    <Typography variant="body2" color="text.secondary" mb={0.5}>
                      Complaints Received
                    </Typography>
                    <Typography variant="h6">{project.public_engagement.complaints_received}</Typography>
                  </Box>
                )}
                {project.public_engagement.common_feedback && (
                  <Box>
                    <Typography variant="body2" color="text.secondary" mb={0.5}>
                      Common Feedback
                    </Typography>
                    <Typography variant="body2">{project.public_engagement.common_feedback}</Typography>
                  </Box>
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProjectDetail;

