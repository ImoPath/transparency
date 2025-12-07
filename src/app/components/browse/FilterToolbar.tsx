"use client";

import React, { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Chip,
  Stack,
  IconButton,
  Typography,
  Button,
} from '@mui/material';
import { IconX, IconFilter, IconRefresh } from '@tabler/icons-react';
import { useTheme } from '@mui/material/styles';
import { FilterToolbarProps } from '@/app/types/project';

const FilterToolbar: React.FC<FilterToolbarProps> = ({
  selectedCounty,
  selectedConstituency,
  selectedSector,
  selectedStatus,
  selectedAgency,
  counties,
  constituencies,
  sectors,
  agencies,
  onCountyChange,
  onConstituencyChange,
  onSectorChange,
  onStatusChange,
  onAgencyChange,
  onSearchChange,
}) => {
  const theme = useTheme();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange(value);
  };

  const handleClearCounty = () => {
    onCountyChange(null);
    onConstituencyChange(null);
  };

  const handleClearConstituency = () => {
    onConstituencyChange(null);
  };

  const handleClearSector = () => {
    onSectorChange(null);
  };

  const handleClearStatus = () => {
    onStatusChange(null);
  };

  const handleClearAgency = () => {
    onAgencyChange(null);
  };

  const handleClearAllFilters = () => {
    setSearchTerm('');
    onSearchChange('');
    onSectorChange(null);
    onStatusChange(null);
    onAgencyChange(null);
    onCountyChange(null);
    onConstituencyChange(null);
  };

  const hasActiveFilters = selectedCounty || selectedConstituency || selectedSector || selectedStatus || selectedAgency || searchTerm;

  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        mb: 2,
        borderRadius: 2,
        border: '1px solid #000',
        backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.background.paper,
      }}
    >
      <Stack spacing={2}>
        {/* First Row: Search and Main Filters */}
        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconFilter size={20} />
            <Typography variant="subtitle2" fontWeight={600}>
              Filters:
            </Typography>
          </Box>

          <TextField
            size="small"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={handleSearchChange}
            sx={{ 
              minWidth: 250, 
              flexGrow: 1,
              '& .MuiOutlinedInput-root': {
                borderColor: '#000',
                '& fieldset': {
                  borderColor: '#000',
                },
              },
            }}
          />

          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>Sector</InputLabel>
            <Select
              value={selectedSector || ''}
              label="Sector"
              onChange={(e) => onSectorChange(e.target.value || null)}
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#000',
                },
              }}
            >
              <MenuItem value="">
                <em>All Sectors</em>
              </MenuItem>
              {sectors.map((sector) => (
                <MenuItem key={sector} value={sector}>
                  {sector}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={selectedStatus || ''}
              label="Status"
              onChange={(e) => onStatusChange((e.target.value || null) as any)}
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#000',
                },
              }}
            >
              <MenuItem value="">
                <em>All Statuses</em>
              </MenuItem>
              <MenuItem value="On Track">On Track</MenuItem>
              <MenuItem value="Delayed">Delayed</MenuItem>
              <MenuItem value="At Risk">At Risk</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Not Started">Not Started</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>County</InputLabel>
            <Select
              value={selectedCounty || ''}
              label="County"
              onChange={(e) => onCountyChange(e.target.value || null)}
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#000',
                },
              }}
            >
              <MenuItem value="">
                <em>All Counties</em>
              </MenuItem>
              {counties.map((county) => (
                <MenuItem key={county} value={county}>
                  {county}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 200 }} disabled={!selectedCounty}>
            <InputLabel>Constituency</InputLabel>
            <Select
              value={selectedConstituency || ''}
              label="Constituency"
              onChange={(e) => onConstituencyChange(e.target.value || null)}
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#000',
                },
              }}
            >
              <MenuItem value="">
                <em>All Constituencies</em>
              </MenuItem>
              {constituencies.map((constituency) => (
                <MenuItem key={constituency} value={constituency}>
                  {constituency}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 220 }}>
            <InputLabel>Implementing Agency</InputLabel>
            <Select
              value={selectedAgency || ''}
              label="Implementing Agency"
              onChange={(e) => onAgencyChange(e.target.value || null)}
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#000',
                },
              }}
            >
              <MenuItem value="">
                <em>All Agencies</em>
              </MenuItem>
              {agencies.map((agency) => (
                <MenuItem key={agency} value={agency}>
                  {agency}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>

        {/* Second Row: Active Filter Chips */}
        {hasActiveFilters && (
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
            <Button
              variant="outlined"
              size="small"
              startIcon={<IconRefresh size={18} />}
              onClick={handleClearAllFilters}
              sx={{ minWidth: 120 }}
            >
              Clear All
            </Button>
            {selectedSector && (
              <Chip
                label={`Sector: ${selectedSector}`}
                onDelete={handleClearSector}
                deleteIcon={<IconX size={16} />}
                size="small"
                color="info"
              />
            )}
            {selectedStatus && (
              <Chip
                label={`Status: ${selectedStatus}`}
                onDelete={handleClearStatus}
                deleteIcon={<IconX size={16} />}
                size="small"
                color="warning"
              />
            )}
            {selectedAgency && (
              <Chip
                label={`Agency: ${selectedAgency}`}
                onDelete={handleClearAgency}
                deleteIcon={<IconX size={16} />}
                size="small"
                color="success"
              />
            )}
            {selectedCounty && (
              <Chip
                label={`County: ${selectedCounty}`}
                onDelete={handleClearCounty}
                deleteIcon={<IconX size={16} />}
                size="small"
                color="primary"
              />
            )}
            {selectedConstituency && (
              <Chip
                label={`Constituency: ${selectedConstituency}`}
                onDelete={handleClearConstituency}
                deleteIcon={<IconX size={16} />}
                size="small"
                color="secondary"
              />
            )}
          </Stack>
        )}
      </Stack>
    </Paper>
  );
};

export default FilterToolbar;

