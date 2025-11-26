"use client"

import React from "react";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { Theme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Logo from "@/app/(DashboardLayout)/layout/shared/logo/Logo";
import Link from "next/link";
import { IconGlobe, IconMenu2 } from "@tabler/icons-react";
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

const TransparencyHeader = () => {
  const AppBarStyled = styled(AppBar)(({ theme }) => ({
    justifyContent: "center",
    [theme.breakpoints.up("lg")]: {
      minHeight: "80px",
    },
    backgroundColor: theme.palette.background.default,
    boxShadow: "none",
    borderBottom: `1px solid ${theme.palette.divider}`,
  }));

  const ToolbarStyled = styled(Toolbar)(({ theme }) => ({
    width: "100%",
    justifyContent: "space-between",
    paddingLeft: "0 !important",
    paddingRight: "0 !important",
    color: theme.palette.text.secondary,
  }));

  const lgUp = useMediaQuery((theme: Theme) => theme.breakpoints.up("lg"));
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleLanguageMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLanguageMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMobileMenuToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <AppBarStyled position="sticky" elevation={0}>
      <Container maxWidth="lg">
        <ToolbarStyled>
          <Logo />
          {lgUp ? (
            <Stack spacing={2} direction="row" alignItems="center" gap={2}>
              <Button
                component={Link}
                href="/transparency#about"
                color="inherit"
                sx={{ textTransform: 'none' }}
              >
                About
              </Button>
              <IconButton
                onClick={handleLanguageMenuOpen}
                color="inherit"
                size="small"
              >
                <IconGlobe size={20} />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleLanguageMenuClose}
              >
                <MenuItem onClick={handleLanguageMenuClose}>English</MenuItem>
                <MenuItem onClick={handleLanguageMenuClose}>Kiswahili</MenuItem>
              </Menu>
            </Stack>
          ) : (
            <IconButton
              color="inherit"
              aria-label="menu"
              onClick={handleMobileMenuToggle}
            >
              <IconMenu2 size="20" />
            </IconButton>
          )}
        </ToolbarStyled>
      </Container>
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleMobileMenuToggle}
        slotProps={{
          paper: {
            sx: {
              width: 270,
              border: "0 !important",
              boxShadow: (theme) => theme.shadows[8],
            },
          }
        }}
      >
        <Box sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Button
              component={Link}
              href="/transparency#about"
              color="inherit"
              fullWidth
              sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
              onClick={handleMobileMenuToggle}
            >
              About
            </Button>
            <Button
              onClick={handleLanguageMenuOpen}
              color="inherit"
              fullWidth
              sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
              startIcon={<IconGlobe size={20} />}
            >
              Language
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </AppBarStyled>
  );
};

export default TransparencyHeader;

