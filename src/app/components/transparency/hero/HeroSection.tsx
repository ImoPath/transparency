"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import { IconSearch, IconArrowRight, IconEye } from "@tabler/icons-react";
import Chip from "@mui/material/Chip";

const HeroSection = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const HeroBox = styled(Box)(({ theme }) => ({
    position: "relative",
    minHeight: "calc(100vh - 80px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
                  url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    [theme.breakpoints.down("md")]: {
      minHeight: "calc(100vh - 60px)",
      padding: theme.spacing(4, 0),
    },
  }));

  const SearchBox = styled(Box)(({ theme }) => ({
    width: "100%",
    maxWidth: "800px",
    margin: "0 auto",
  }));

  const SearchInput = styled(TextField)(({ theme }) => ({
    "& .MuiOutlinedInput-root": {
      backgroundColor: theme.palette.background.paper,
      borderRadius: "12px",
      fontSize: "18px",
      padding: "4px 8px",
      "& fieldset": {
        borderColor: theme.palette.divider,
      },
      "&:hover fieldset": {
        borderColor: theme.palette.primary.main,
      },
      "&.Mui-focused fieldset": {
        borderColor: theme.palette.primary.main,
        borderWidth: "2px",
      },
    },
  }));

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Navigate to chat page with the initial prompt
      const encodedPrompt = encodeURIComponent(searchQuery.trim());
      router.push(`/chat?prompt=${encodedPrompt}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const examplePrompts = [
    "When will the new water project be completed in Machakos?",
    "What's the budget for the school construction in Turkana?",
    "How many classrooms were built in Kibera settlement?",
  ];

  const handlePromptClick = (prompt: string) => {
    setSearchQuery(prompt);
    // Navigate directly to chat with the selected prompt
    const encodedPrompt = encodeURIComponent(prompt);
    router.push(`/chat?prompt=${encodedPrompt}`);
  };

  return (
    <HeroBox>
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Stack
          spacing={4}
          alignItems="center"
          sx={{ textAlign: "center", py: 8 }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.5rem", md: "4rem", lg: "5rem" },
              fontWeight: 700,
              color: "white",
              lineHeight: 1.2,
              mb: 2,
            }}
          >
            Transparency at Your Fingertips
          </Typography>

          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: "1rem", md: "1.25rem" },
              color: "rgba(255, 255, 255, 0.9)",
              maxWidth: "600px",
              mb: 4,
            }}
          >
            Ask about any government project. Get verified, real-time updates
            instantly.
          </Typography>

          <SearchBox>
            <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
              <SearchInput
                fullWidth
                placeholder="Ask something like: How much was spent on the road project in Kisumu?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                InputProps={{
                  startAdornment: (
                    <IconSearch
                      size={24}
                      style={{ marginRight: 8, color: "#666" }}
                    />
                  ),
                }}
              />
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={handleSearch}
                endIcon={<IconArrowRight size={20} />}
                sx={{
                  minWidth: "120px",
                  height: "56px",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: 600,
                  textTransform: "none",
                }}
              >
                Ask
              </Button>
            </Stack>

            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              justifyContent="center"
              gap={1}
            >
              {examplePrompts.map((prompt, index) => (
                <Chip
                  key={index}
                  label={prompt}
                  onClick={() => handlePromptClick(prompt)}
                  sx={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    color: "white",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                    },
                    cursor: "pointer",
                  }}
                />
              ))}
            </Stack>

            <Typography
              variant="caption"
              sx={{
                display: "block",
                textAlign: "center",
                color: "rgba(255, 255, 255, 0.8)",
                mt: 3,
                fontSize: "0.875rem",
              }}
            >
              Powered by official government project data. Updated regularly.
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              size="small"
              onClick={() => router.push("/browse")}
              startIcon={<IconEye size={20} />}
              sx={{
                minWidth: "120px",
                height: "32px",
                marginTop: "10px",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: 600,
                textTransform: "none",
              }}
            >
              Browse Projects
            </Button>
          </SearchBox>
        </Stack>
      </Container>
    </HeroBox>
  );
};

export default HeroSection;
