"use client"

import React from "react";
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { Grid } from '@mui/material';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { IconRobot, IconShieldCheck, IconRefresh } from "@tabler/icons-react";
import Avatar from '@mui/material/Avatar';

const ValueProposition = () => {
  const ValueBox = styled(Box)(({ theme }) => ({
    padding: theme.spacing(8, 0),
    backgroundColor: theme.palette.background.default,
  }));

  const FeatureCard = styled(Box)(({ theme }) => ({
    textAlign: 'center',
    padding: theme.spacing(3),
  }));

  const features = [
    {
      icon: <IconRobot size={40} />,
      title: "AI Chatbot",
      description: "Ask in plain language",
      color: "primary",
    },
    {
      icon: <IconShieldCheck size={40} />,
      title: "Verified Data",
      description: "Direct from official sources",
      color: "success",
    },
    {
      icon: <IconRefresh size={40} />,
      title: "Real-Time Updates",
      description: "Updated as projects progress",
      color: "info",
    },
  ];

  return (
    <ValueBox>
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="center">
          {features.map((feature, index) => (
            <Grid
              key={index}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
              }}
            >
              <FeatureCard>
                <Avatar
                  sx={{
                    bgcolor: `${feature.color}.light`,
                    color: `${feature.color}.main`,
                    width: 80,
                    height: 80,
                    margin: '0 auto 24px',
                  }}
                >
                  {feature.icon}
                </Avatar>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  {feature.description}
                </Typography>
              </FeatureCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </ValueBox>
  );
};

export default ValueProposition;

