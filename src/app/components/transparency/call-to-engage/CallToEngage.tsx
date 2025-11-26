"use client"

import React from "react";
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const CallToEngage = () => {
  const CallBox = styled(Box)(({ theme }) => ({
    padding: theme.spacing(6, 0),
    backgroundColor: theme.palette.background.paper,
    textAlign: 'center',
  }));

  return (
    <CallBox>
      <Container maxWidth="md">
        <Typography
          variant="h5"
          sx={{
            color: 'text.secondary',
            fontWeight: 400,
          }}
        >
          Ready to start? Just type your question above.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            mt: 2,
            fontSize: '1rem',
          }}
        >
          No sign up. No downloads. Just ask.
        </Typography>
      </Container>
    </CallBox>
  );
};

export default CallToEngage;

