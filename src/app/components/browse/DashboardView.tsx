"use client";

import React, { useMemo } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Stack,
  useTheme,
} from '@mui/material';
import dynamic from 'next/dynamic';
import { ApexOptions } from 'apexcharts';
import { Project } from '@/app/types/project';
import {
  IconCurrencyDollar,
  IconTrendingUp,
  IconBuilding,
  IconClock,
  IconCheck,
  IconAlertTriangle,
  IconX,
} from '@tabler/icons-react';

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

interface DashboardViewProps {
  projects: Project[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ projects }) => {
  const theme = useTheme();

  // Calculate key metrics
  const metrics = useMemo(() => {
    const totalProjects = projects.length;
    const totalAllocated = projects.reduce((sum, p) => sum + p.budget.allocated_amount_kes, 0);
    const totalDisbursed = projects.reduce((sum, p) => sum + p.budget.disbursed_amount_kes, 0);
    const avgProgress = projects.length > 0
      ? projects.reduce((sum, p) => sum + p.progress.percentage_complete, 0) / projects.length
      : 0;
    
    const statusCounts = projects.reduce((acc, p) => {
      acc[p.progress.status] = (acc[p.progress.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const onTrackCount = statusCounts['On Track'] || 0;
    const delayedCount = statusCounts['Delayed'] || 0;
    const atRiskCount = statusCounts['At Risk'] || 0;
    const completedCount = statusCounts['Completed'] || 0;
    const notStartedCount = statusCounts['Not Started'] || 0;

    return {
      totalProjects,
      totalAllocated,
      totalDisbursed,
      avgProgress,
      onTrackCount,
      delayedCount,
      atRiskCount,
      completedCount,
      notStartedCount,
    };
  }, [projects]);

  // Prepare expenditure over time data (dummy data for now)
  const expenditureData = useMemo(() => {
    // Generate dummy monthly expenditure data
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    const data = months.slice(0, currentMonth + 1).map((_, index) => {
      // Simulate expenditure pattern
      const baseAmount = metrics.totalDisbursed / (currentMonth + 1);
      const variation = (Math.random() - 0.5) * 0.3; // ±15% variation
      return Math.round(baseAmount * (1 + variation));
    });
    
    return {
      categories: months.slice(0, currentMonth + 1),
      series: data,
    };
  }, [metrics.totalDisbursed]);

  // Sector distribution data
  const sectorData = useMemo(() => {
    const sectorCounts = projects.reduce((acc, p) => {
      acc[p.sector] = (acc[p.sector] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      labels: Object.keys(sectorCounts),
      series: Object.values(sectorCounts),
    };
  }, [projects]);

  // Status distribution data
  const statusData = useMemo(() => {
    return {
      labels: ['On Track', 'Delayed', 'At Risk', 'Completed', 'Not Started'],
      series: [
        metrics.onTrackCount,
        metrics.delayedCount,
        metrics.atRiskCount,
        metrics.completedCount,
        metrics.notStartedCount,
      ],
    };
  }, [metrics]);

  // Agency distribution data
  const agencyData = useMemo(() => {
    const agencyCounts = projects.reduce((acc, p) => {
      acc[p.implementing_agency] = (acc[p.implementing_agency] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Get top 5 agencies
    const sorted = Object.entries(agencyCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);

    return {
      labels: sorted.map(([name]) => name),
      series: sorted.map(([, count]) => count),
    };
  }, [projects]);

  // Format currency
  const formatCurrency = (amount: number) => {
    if (amount >= 1000000000) {
      return `KES ${(amount / 1000000000).toFixed(2)}B`;
    }
    if (amount >= 1000000) {
      return `KES ${(amount / 1000000).toFixed(2)}M`;
    }
    if (amount >= 1000) {
      return `KES ${(amount / 1000).toFixed(2)}K`;
    }
    return `KES ${amount.toLocaleString()}`;
  };

  // Chart options
  const expenditureChartOptions: ApexOptions = {
    chart: {
      type: 'area',
      height: 300,
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.3,
      },
    },
    xaxis: {
      categories: expenditureData.categories,
    },
    yaxis: {
      labels: {
        formatter: (val: number) => formatCurrency(val),
      },
    },
    tooltip: {
      y: {
        formatter: (val: number) => formatCurrency(val),
      },
    },
    colors: [theme.palette.primary.main],
    grid: {
      borderColor: theme.palette.divider,
    },
  };

  const sectorChartOptions: ApexOptions = {
    chart: {
      type: 'donut',
      height: 300,
    },
    labels: sectorData.labels,
    legend: {
      position: 'bottom',
    },
    colors: [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.success.main,
      theme.palette.warning.main,
      theme.palette.error.main,
      theme.palette.info.main,
    ],
    dataLabels: {
      enabled: true,
      formatter: (val: number) => `${val.toFixed(1)}%`,
    },
  };

  const statusChartOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 300,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 4,
      },
    },
    dataLabels: {
      enabled: true,
    },
    xaxis: {
      categories: statusData.labels,
    },
    colors: [
      theme.palette.success.main,
      theme.palette.warning.main,
      theme.palette.error.main,
      theme.palette.info.main,
      theme.palette.grey[500],
    ],
    grid: {
      borderColor: theme.palette.divider,
    },
  };

  const agencyChartOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 300,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: false,
      },
    },
    dataLabels: {
      enabled: true,
    },
    xaxis: {
      categories: agencyData.labels,
      labels: {
        rotate: -45,
        style: {
          fontSize: '11px',
        },
      },
    },
    colors: [theme.palette.primary.main],
    grid: {
      borderColor: theme.palette.divider,
    },
  };

  if (projects.length === 0) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 4,
        }}
      >
        <Typography variant="h6" color="text.secondary">
          No projects found. Try adjusting your filters.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2, height: '100%', overflowY: 'auto' }}>
      <Typography variant="h5" fontWeight={600} mb={3}>
        Project Dashboard
      </Typography>

      {/* Key Metrics Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              color: 'white',
              height: '100%',
            }}
          >
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="caption" sx={{ opacity: 0.9 }}>
                    Total Projects
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {metrics.totalProjects}
                  </Typography>
                </Box>
                <IconBuilding size={40} style={{ opacity: 0.8 }} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
              color: 'white',
              height: '100%',
            }}
          >
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="caption" sx={{ opacity: 0.9 }}>
                    Total Allocated
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {formatCurrency(metrics.totalAllocated)}
                  </Typography>
                </Box>
                <IconCurrencyDollar size={40} style={{ opacity: 0.8 }} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.info.main} 0%, ${theme.palette.info.dark} 100%)`,
              color: 'white',
              height: '100%',
            }}
          >
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="caption" sx={{ opacity: 0.9 }}>
                    Total Disbursed
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {formatCurrency(metrics.totalDisbursed)}
                  </Typography>
                </Box>
                <IconTrendingUp size={40} style={{ opacity: 0.8 }} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.warning.main} 0%, ${theme.palette.warning.dark} 100%)`,
              color: 'white',
              height: '100%',
            }}
          >
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="caption" sx={{ opacity: 0.9 }}>
                    Avg. Progress
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {metrics.avgProgress.toFixed(1)}%
                  </Typography>
                </Box>
                <IconClock size={40} style={{ opacity: 0.8 }} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Status Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <IconCheck size={32} color={theme.palette.success.main} />
            <Typography variant="h6" fontWeight={600} mt={1}>
              {metrics.onTrackCount}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              On Track
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <IconAlertTriangle size={32} color={theme.palette.warning.main} />
            <Typography variant="h6" fontWeight={600} mt={1}>
              {metrics.delayedCount}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Delayed
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <IconAlertTriangle size={32} color={theme.palette.error.main} />
            <Typography variant="h6" fontWeight={600} mt={1}>
              {metrics.atRiskCount}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              At Risk
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <IconCheck size={32} color={theme.palette.info.main} />
            <Typography variant="h6" fontWeight={600} mt={1}>
              {metrics.completedCount}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Completed
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <IconX size={32} color={theme.palette.grey[500]} />
            <Typography variant="h6" fontWeight={600} mt={1}>
              {metrics.notStartedCount}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Not Started
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts Row 1 */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Expenditure Over Time
            </Typography>
            {typeof window !== 'undefined' && (
              <Chart
                options={expenditureChartOptions}
                series={[{ name: 'Disbursed Amount', data: expenditureData.series }]}
                type="area"
                height={300}
              />
            )}
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Projects by Sector
            </Typography>
            {typeof window !== 'undefined' && (
              <Chart
                options={sectorChartOptions}
                series={sectorData.series}
                type="donut"
                height={300}
              />
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Charts Row 2 */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Projects by Status
            </Typography>
            {typeof window !== 'undefined' && (
              <Chart
                options={statusChartOptions}
                series={[{ name: 'Projects', data: statusData.series }]}
                type="bar"
                height={300}
              />
            )}
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Top 5 Implementing Agencies
            </Typography>
            {typeof window !== 'undefined' && (
              <Chart
                options={agencyChartOptions}
                series={[{ name: 'Projects', data: agencyData.series }]}
                type="bar"
                height={300}
              />
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardView;

