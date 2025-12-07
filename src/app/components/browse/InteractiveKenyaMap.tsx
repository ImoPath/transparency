"use client";

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps';
import { Box, Typography, IconButton } from '@mui/material';
import { IconZoomIn, IconZoomOut, IconArrowsMaximize } from '@tabler/icons-react';
import { useTheme } from '@mui/material/styles';
import { Project, InteractiveKenyaMapProps } from '@/app/types/project';

// Zoom Controls Component - placed outside ZoomableGroup to avoid context issues
const ZoomControls: React.FC<{ onZoomIn: () => void; onZoomOut: () => void; onReset: () => void }> = ({
  onZoomIn,
  onZoomOut,
  onReset,
}) => {
  const theme = useTheme();
  
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 16,
        right: 16,
        backgroundColor: theme.palette.background.paper,
        borderRadius: 2,
        boxShadow: theme.shadows[3],
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        zIndex: 10,
      }}
    >
      <IconButton
        size="small"
        onClick={onZoomIn}
        sx={{ borderRadius: 0 }}
        title="Zoom In"
      >
        <IconZoomIn size={20} />
      </IconButton>
      <IconButton
        size="small"
        onClick={onZoomOut}
        sx={{ borderRadius: 0 }}
        title="Zoom Out"
      >
        <IconZoomOut size={20} />
      </IconButton>
      <IconButton
        size="small"
        onClick={onReset}
        sx={{ borderRadius: 0 }}
        title="Reset View"
      >
        <IconArrowsMaximize size={20} />
      </IconButton>
    </Box>
  );
};

const InteractiveKenyaMap: React.FC<InteractiveKenyaMapProps> = ({
  selectedCounty,
  selectedConstituency,
  projects,
  onCountyClick,
  onConstituencyClick,
  onProjectClick,
}) => {
  const theme = useTheme();
  const [countiesData, setCountiesData] = useState<any>(null);
  const [constituenciesData, setConstituenciesData] = useState<any>(null);
  const [hoveredCounty, setHoveredCounty] = useState<string | null>(null);
  const [hoveredConstituency, setHoveredConstituency] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ coordinates: [37.9062, 0.0236] as [number, number], zoom: 1 });

  // Ensure component only renders on client to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
    
    // Load GeoJSON data
    fetch('/geojson/gadm41_KEN_1.json')
      .then((res) => res.json())
      .then((data) => setCountiesData(data))
      .catch((err) => console.error('Error loading counties:', err));

    fetch('/geojson/gadm41_KEN_2.json')
      .then((res) => res.json())
      .then((data) => setConstituenciesData(data))
      .catch((err) => console.error('Error loading constituencies:', err));
  }, []);

  // Filter projects based on selections
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (selectedCounty && project.location.county !== selectedCounty) return false;
      if (selectedConstituency && project.location.constituency !== selectedConstituency) return false;
      return true;
    });
  }, [projects, selectedCounty, selectedConstituency]);

  const getCountyFill = (countyName: string) => {
    if (selectedCounty === countyName) {
      return theme.palette.primary.main;
    }
    if (hoveredCounty === countyName) {
      // Higher contrast hover color
      return theme.palette.mode === 'dark' 
        ? theme.palette.primary.light 
        : theme.palette.primary.main;
    }
    // Lighter default color for better contrast
    return theme.palette.mode === 'dark' 
      ? theme.palette.grey[800] 
      : theme.palette.grey[100];
  };

  const getConstituencyFill = (constituencyName: string) => {
    if (selectedConstituency === constituencyName) {
      return theme.palette.secondary.main;
    }
    if (hoveredConstituency === constituencyName) {
      // Higher contrast hover color
      return theme.palette.mode === 'dark' 
        ? theme.palette.secondary.light 
        : theme.palette.secondary.main;
    }
    return 'transparent';
  };

  const getProjectColor = (status: Project['progress']['status']) => {
    switch (status) {
      case 'On Track':
      case 'Delayed':
      case 'At Risk':
        return theme.palette.success.main; // Ongoing = green
      case 'Completed':
        return theme.palette.info.main; // Complete = blue
      case 'Not Started':
        return theme.palette.warning.main; // Stalled = yellow (treating Not Started as stalled)
      default:
        return theme.palette.grey[500]; // Dropped = gray
    }
  };

  // Extract county name from feature properties
  const getCountyName = (feature: any): string => {
    return feature.properties?.NAME_1 || feature.properties?.VARNAME_1 || '';
  };

  // Extract constituency name from feature properties
  const getConstituencyName = (feature: any): string => {
    return feature.properties?.NAME_2 || feature.properties?.VARNAME_2 || '';
  };

  // Prevent hydration mismatch by not rendering map until mounted
  if (!mounted) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[900] : theme.palette.grey[100],
        }}
      >
        <Typography>Loading map...</Typography>
      </Box>
    );
  }

  // Show loading state if data not loaded yet
  if (!countiesData) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[900] : theme.palette.grey[100],
        }}
      >
        <Typography>Loading map...</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        height: '100%',
        width: '100%',
        position: 'relative',
        backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[900] : theme.palette.grey[50],
        borderRadius: 2,
        overflow: 'hidden',
      }}
    >
      <Box ref={mapContainerRef} sx={{ width: '100%', height: '100%' }}>
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            center: position.coordinates,
            scale: 2500 * position.zoom,
          }}
          style={{ width: '100%', height: '100%' }}
        >
          <ZoomableGroup
            zoom={position.zoom}
            center={position.coordinates}
          >
            {/* Render Counties */}
            {countiesData && (
            <Geographies geography={countiesData}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const countyName = getCountyName(geo);
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={getCountyFill(countyName)}
                      stroke={theme.palette.mode === 'dark' ? theme.palette.grey[600] : theme.palette.grey[400]}
                      strokeWidth={selectedCounty === countyName ? 2.5 : 1.5}
                      style={{
                        default: {
                          outline: 'none',
                          cursor: 'pointer',
                        },
                        hover: {
                          outline: 'none',
                          fill: theme.palette.mode === 'dark' 
                            ? theme.palette.primary.light 
                            : theme.palette.primary.main,
                          stroke: theme.palette.primary.main,
                          strokeWidth: 2,
                        },
                        pressed: {
                          outline: 'none',
                        },
                      }}
                      onMouseEnter={() => setHoveredCounty(countyName)}
                      onMouseLeave={() => setHoveredCounty(null)}
                      onClick={() => {
                        if (countyName) {
                          onCountyClick(countyName);
                        }
                      }}
                    />
                  );
                })
              }
            </Geographies>
            )}

            {/* Render Constituencies if county is selected */}
            {selectedCounty && constituenciesData && (
            <Geographies geography={constituenciesData}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const constituencyName = getConstituencyName(geo);
                  const constituencyCounty = geo.properties?.NAME_1 || '';
                  
                  // Only show constituencies in selected county
                  if (constituencyCounty !== selectedCounty) {
                    return null;
                  }

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={getConstituencyFill(constituencyName)}
                      stroke={theme.palette.secondary.main}
                      strokeWidth={selectedConstituency === constituencyName ? 2 : 1}
                      style={{
                        default: {
                          outline: 'none',
                          cursor: 'pointer',
                        },
                        hover: {
                          outline: 'none',
                          fill: theme.palette.secondary.light,
                        },
                        pressed: {
                          outline: 'none',
                        },
                      }}
                      onMouseEnter={() => setHoveredConstituency(constituencyName)}
                      onMouseLeave={() => setHoveredConstituency(null)}
                      onClick={() => {
                        if (constituencyName) {
                          onConstituencyClick(constituencyName);
                        }
                      }}
                    />
                  );
                })
              }
            </Geographies>
            )}

            {/* Render Project Markers */}
            {filteredProjects.map((project) => {
              // Convert from {lat, lng} to [lng, lat] for map coordinates
              const coordinates: [number, number] = [
                project.location.geocoordinates.lng,
                project.location.geocoordinates.lat,
              ];
              return (
                <Marker key={project.project_id} coordinates={coordinates}>
                  <g>
                    <circle
                      r={8}
                      fill={getProjectColor(project.progress.status)}
                      stroke="#fff"
                      strokeWidth={2}
                      style={{ cursor: 'pointer' }}
                      onClick={() => onProjectClick?.(project)}
                    />
                    <title>{project.name}</title>
                  </g>
                </Marker>
              );
            })}
          </ZoomableGroup>
        </ComposableMap>
      </Box>

      {/* Zoom Controls */}
      <ZoomControls
        onZoomIn={() => {
          setPosition((prev) => ({
            ...prev,
            zoom: Math.min(prev.zoom * 1.5, 5),
          }));
        }}
        onZoomOut={() => {
          setPosition((prev) => ({
            ...prev,
            zoom: Math.max(prev.zoom / 1.5, 0.5),
          }));
        }}
        onReset={() => {
          setPosition({
            coordinates: [37.9062, 0.0236],
            zoom: 1,
          });
        }}
      />

      {/* Instructions */}
      <Box
        sx={{
          position: 'absolute',
          top: 16,
          left: 16,
          backgroundColor: theme.palette.background.paper,
          p: 1.5,
          borderRadius: '12px',
          boxShadow: theme.shadows[3],
          zIndex: 10,
        }}
      >
        <Typography variant="caption" fontWeight={600} color="text.secondary">
          Click county to filter
        </Typography>
      </Box>

      {/* Legend */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 16,
          right: 16,
          backgroundColor: theme.palette.background.paper,
          p: 2,
          borderRadius: '12px',
          boxShadow: theme.shadows[3],
        }}
      >
        <Typography variant="caption" fontWeight={600} mb={1} display="block">
          Project Status
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: theme.palette.success.main,
              }}
            />
            <Typography variant="caption">Ongoing</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: theme.palette.info.main,
              }}
            />
            <Typography variant="caption">Complete</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: theme.palette.warning.main,
              }}
            />
            <Typography variant="caption">Stalled</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: theme.palette.grey[500],
              }}
            />
            <Typography variant="caption">Dropped</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default InteractiveKenyaMap;

