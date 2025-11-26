"use client"

import React from "react";
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { Grid } from '@mui/material';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';

const TransparencyFooter = () => {
  const FooterBox = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderTop: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(6, 0),
  }));

  const footerSections = [
    {
      title: "About",
      links: [
        { label: "About the platform", href: "/transparency#about" },
        { label: "Data sources", href: "/transparency#data-sources" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms of use", href: "/transparency#terms" },
        { label: "Accessibility statement", href: "/transparency#accessibility" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "Contact / feedback", href: "/transparency#contact" },
      ],
    },
  ];

  return (
    <FooterBox id="about">
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {footerSections.map((section, index) => (
            <Grid
              key={index}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  mb: 2,
                  fontSize: '1rem',
                }}
              >
                {section.title}
              </Typography>
              <Stack spacing={1}>
                {section.links.map((link, linkIndex) => (
                  <Link
                    key={linkIndex}
                    href={link.href}
                    underline="hover"
                    color="text.secondary"
                    sx={{
                      fontSize: '0.875rem',
                      '&:hover': {
                        color: 'primary.main',
                      },
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            mt: 6,
            pt: 4,
            borderTop: (theme) => `1px solid ${theme.palette.divider}`,
            textAlign: 'center',
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontSize: '0.875rem' }}
          >
            © {new Date().getFullYear()} Government Transparency Platform. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </FooterBox>
  );
};

export default TransparencyFooter;

