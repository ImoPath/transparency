"use client"

import React from "react";
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { Grid } from '@mui/material';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { IconMessageQuestion, IconDatabase, IconCheck } from "@tabler/icons-react";
import Avatar from '@mui/material/Avatar';

const HowItWorks = () => {
  const HowBox = styled(Box)(({ theme }) => ({
    padding: theme.spacing(10, 0),
    backgroundColor: theme.palette.background.default,
  }));

  const StepCard = styled(Box)(({ theme }) => ({
    textAlign: 'center',
    padding: theme.spacing(3),
    position: 'relative',
  }));

  const StepNumber = styled(Avatar)(({ theme }) => ({
    width: 60,
    height: 60,
    margin: '0 auto 24px',
    bgcolor: theme.palette.primary.main,
    color: 'white',
    fontSize: '24px',
    fontWeight: 700,
  }));

  const steps = [
    {
      number: "1",
      icon: <IconMessageQuestion size={32} />,
      title: "Ask a question",
      description: "Type your question about any government project in natural language.",
    },
    {
      number: "2",
      icon: <IconDatabase size={32} />,
      title: "AI checks live project data",
      description: "Our AI searches through verified government project databases in real-time.",
    },
    {
      number: "3",
      icon: <IconCheck size={32} />,
      title: "Receive clear answer – verified",
      description: "Get accurate, up-to-date information sourced directly from official records.",
    },
  ];

  return (
    <HowBox>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          sx={{
            textAlign: 'center',
            fontWeight: 700,
            mb: 8,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          How It Works
        </Typography>
        <Grid container spacing={4}>
          {steps.map((step, index) => (
            <Grid
              key={index}
              size={{
                xs: 12,
                md: 4,
              }}
            >
              <StepCard>
                <StepNumber>{step.number}</StepNumber>
                <Box
                  sx={{
                    mb: 2,
                    color: 'primary.main',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  {step.icon}
                </Box>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  {step.title}
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  {step.description}
                </Typography>
              </StepCard>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              fontStyle: 'italic',
              fontSize: '0.95rem',
            }}
          >
            Built with responsible AI. No assumptions — only facts.
          </Typography>
        </Box>
      </Container>
    </HowBox>
  );
};

export default HowItWorks;

