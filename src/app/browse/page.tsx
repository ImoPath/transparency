"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { Box, Grid, Container, ToggleButton, ToggleButtonGroup, Paper, Stack, CircularProgress, Alert, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import FilterToolbar from '@/app/components/browse/FilterToolbar';
import ProjectList from '@/app/components/browse/ProjectList';
import DashboardView from '@/app/components/browse/DashboardView';
import ChatView from '@/app/components/browse/ChatView';
import { Project } from '@/app/types/project';
import PageContainer from '@/app/components/container/PageContainer';
import { IconMap, IconDashboard, IconMessageCircle } from '@tabler/icons-react';
import Image from 'next/image';

// Dynamically import the map component to avoid SSR hydration issues
const InteractiveKenyaMap = dynamic(
  () => import('@/app/components/browse/InteractiveKenyaMap'),
  { 
    ssr: false,
    loading: () => (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'grey.100',
        }}
      >
        Loading map...
      </Box>
    ),
  }
);

type ViewMode = 'map' | 'dashboard' | 'chat';

export default function BrowsePage() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [selectedCounty, setSelectedCounty] = useState<string | null>(null);
  const [selectedConstituency, setSelectedConstituency] = useState<string | null>(null);
  const [selectedSector, setSelectedSector] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<Project['progress']['status'] | null>(null);
  const [selectedAgency, setSelectedAgency] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch projects from API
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
  
  // Extract unique values from projects
  const counties = useMemo(() => {
    return Array.from(new Set(projects.map((p) => p.location.county).filter(Boolean))).sort();
  }, [projects]);

  const constituencies = useMemo(() => {
    if (selectedCounty) {
      return Array.from(
        new Set(
          projects
            .filter((p) => p.location.county === selectedCounty)
            .map((p) => p.location.constituency)
            .filter(Boolean)
        )
      ).sort();
    } else {
      return Array.from(
        new Set(projects.map((p) => p.location.constituency).filter(Boolean))
      ).sort();
    }
  }, [selectedCounty, projects]);

  const sectors = useMemo(() => {
    return Array.from(new Set(projects.map((p) => p.sector).filter(Boolean))).sort();
  }, [projects]);

  const agencies = useMemo(() => {
    return Array.from(new Set(projects.map((p) => p.implementing_agency).filter(Boolean))).sort();
  }, [projects]);

  // Filter projects based on selections and search
  const filteredProjects = useMemo(() => {
    let filtered = [...projects];

    // Filter by sector
    if (selectedSector) {
      filtered = filtered.filter((p) => p.sector === selectedSector);
    }

    // Filter by status
    if (selectedStatus) {
      filtered = filtered.filter((p) => p.progress.status === selectedStatus);
    }

    // Filter by implementing agency
    if (selectedAgency) {
      filtered = filtered.filter((p) => p.implementing_agency === selectedAgency);
    }

    // Filter by county
    if (selectedCounty) {
      filtered = filtered.filter((p) => p.location.county === selectedCounty);
    }

    // Filter by constituency
    if (selectedConstituency) {
      filtered = filtered.filter((p) => p.location.constituency === selectedConstituency);
    }

    // Filter by search term
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower) ||
          p.location.county.toLowerCase().includes(searchLower) ||
          p.location.constituency.toLowerCase().includes(searchLower) ||
          p.sector.toLowerCase().includes(searchLower) ||
          p.implementing_agency.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  }, [projects, selectedSector, selectedStatus, selectedAgency, selectedCounty, selectedConstituency, searchTerm]);

  const handleCountyClick = (countyName: string) => {
    if (selectedCounty === countyName) {
      setSelectedCounty(null);
      setSelectedConstituency(null);
    } else {
      setSelectedCounty(countyName);
      setSelectedConstituency(null);
    }
  };

  const handleConstituencyClick = (constituencyName: string) => {
    if (selectedConstituency === constituencyName) {
      setSelectedConstituency(null);
    } else {
      setSelectedConstituency(constituencyName);
    }
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProjectId(project.project_id);
    // Navigate to project detail page
    router.push(`/browse/${project.project_id}`);
  };

  const handleViewChange = (
    event: React.MouseEvent<HTMLElement>,
    newView: ViewMode | null,
  ) => {
    if (newView !== null) {
      setViewMode(newView);
    }
  };

  // Show loading state
  if (loading) {
    return (
      <PageContainer
        title="Browse Projects"
        description="Explore ongoing government projects across Kenya"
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
        title="Browse Projects"
        description="Explore ongoing government projects across Kenya"
      >
        <Container maxWidth={false} sx={{ py: 3, minHeight: 'calc(100vh - 100px)' }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer
      title="Browse Projects"
      description="Explore ongoing government projects across Kenya"
    >
      <Container maxWidth={false} sx={{ py: 3, minHeight: 'calc(100vh - 100px)' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* View Toggle Buttons */}
          <Paper
            elevation={1}
            sx={{
              p: 1,
              mb: 2,
              display: 'flex',
              justifyContent: 'center',
              backgroundColor: '#000',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Image
              src="/images/logos/coatofarms.jpg"
              alt="Coat of Arms"
              width={32}
              height={32}
              style={{ objectFit: 'contain' }}
            />
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={handleViewChange}
              aria-label="view mode"
              size="small"
              sx={{
                '& .MuiToggleButton-root': {
                  color: '#fff',
                  '&.Mui-selected': {
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    color: '#fff',
                  },
                },
              }}
            >
              <ToggleButton value="map" aria-label="map view">
                <Stack direction="row" spacing={1} alignItems="center">
                  <IconMap size={18} />
                  <span>Map View</span>
                </Stack>
              </ToggleButton>
              <ToggleButton value="dashboard" aria-label="dashboard view">
                <Stack direction="row" spacing={1} alignItems="center">
                  <IconDashboard size={18} />
                  <span>Dashboard View</span>
                </Stack>
              </ToggleButton>
              <ToggleButton value="chat" aria-label="chat view">
                <Stack direction="row" spacing={1} alignItems="center">
                  <IconMessageCircle size={18} />
                  <span>Chat</span>
                </Stack>
              </ToggleButton>
            </ToggleButtonGroup>
          </Paper>

          {/* Filter Toolbar */}
          <FilterToolbar
            selectedCounty={selectedCounty}
            selectedConstituency={selectedConstituency}
            selectedSector={selectedSector}
            selectedStatus={selectedStatus}
            selectedAgency={selectedAgency}
            counties={counties}
            constituencies={constituencies}
            sectors={sectors}
            agencies={agencies}
            onCountyChange={setSelectedCounty}
            onConstituencyChange={setSelectedConstituency}
            onSectorChange={setSelectedSector}
            onStatusChange={setSelectedStatus}
            onAgencyChange={setSelectedAgency}
            onSearchChange={setSearchTerm}
          />

          {/* Main Content: Map View, Dashboard View, or Chat View */}
          {viewMode === 'map' ? (
            <Grid container spacing={2} sx={{ flex: 1, minHeight: 0 }}>
              {/* Left Half: Interactive Map */}
              <Grid size={{ xs: 12, md: 6 }} sx={{ height: '100%', minHeight: 500 }}>
                <Box sx={{ height: '100%' }}>
                  <InteractiveKenyaMap
                    selectedCounty={selectedCounty}
                    selectedConstituency={selectedConstituency}
                    projects={filteredProjects}
                    onCountyClick={handleCountyClick}
                    onConstituencyClick={handleConstituencyClick}
                    onProjectClick={handleProjectClick}
                  />
                </Box>
              </Grid>

              {/* Right Half: Project List */}
              <Grid size={{ xs: 12, md: 6 }} sx={{ height: '100vh', minHeight: 500 }}>
                <Box sx={{ height: '100%', overflow: 'hidden' }}>
                  <ProjectList
                    projects={filteredProjects}
                    onProjectClick={handleProjectClick}
                    selectedProjectId={selectedProjectId}
                  />
                </Box>
              </Grid>
            </Grid>
          ) : viewMode === 'dashboard' ? (
            <Box sx={{ flex: 1, minHeight: 0, mt: 2 }}>
              <DashboardView projects={filteredProjects} />
            </Box>
          ) : (
            <Box sx={{ flex: 1, minHeight: 0, mt: 2 }}>
              <ChatView projects={filteredProjects} />
            </Box>
          )}
        </Box>
      </Container>
    </PageContainer>
  );
}

BrowsePage.layout = "Blank";

