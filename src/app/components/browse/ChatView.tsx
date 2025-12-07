"use client";

import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  IconButton,
  Typography,
  Stack,
  CircularProgress,
  useTheme,
  Avatar,
} from '@mui/material';
import { IconSend, IconUser } from '@tabler/icons-react';
import Image from 'next/image';
import { Project } from '@/app/types/project';
import Link from 'next/link';
import { Button } from '@mui/material';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
  projectLinks?: Array<{ 
    projectId: string; 
    projectName: string; 
    dataSources?: Array<{ type: string; retrieved_from: string; verification_status: string; last_synced: string; links?: string[] }> 
  }>;
}

interface ChatViewProps {
  projects: Project[];
  initialPrompt?: string;
}

const ChatView: React.FC<ChatViewProps> = ({ projects, initialPrompt }) => {
  const theme = useTheme();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hello! I'm your AI assistant specialized in answering questions about ${projects.length} government projects in Kenya. I can help you explore project details, statistics, sectors, locations, budgets, progress, and any other information about these projects. 

Please note: I'm designed exclusively to help with project-related questions. What would you like to know about the projects?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasSentInitialPrompt, setHasSentInitialPrompt] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (customInput?: string) => {
    const messageContent = customInput || input.trim();
    if (!messageContent || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: messageContent,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!customInput) {
      setInput('');
    }
    setIsLoading(true);

    try {
      // Include the new user message in the API call
      const messagesToSend = [...messages, userMessage];
      const response = await fetch('/api/projects/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: messagesToSend.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          projects: projects,
        }),
      });

      const data = await response.json();

      if (data.status === 200 && data.data) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: data.data.content,
          timestamp: new Date(),
          projectLinks: data.data.projectLinks || [],
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(data.msg || 'Failed to get response');
      }
    } catch (error: any) {
      const errorMessage: Message = {
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.message || 'Unable to process your request. Please try again.'}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-send initial prompt if provided
  useEffect(() => {
    if (initialPrompt && !hasSentInitialPrompt && messages.length === 1) {
      setHasSentInitialPrompt(true);
      // Small delay to ensure component is mounted
      setTimeout(() => {
        handleSend(initialPrompt);
      }, 500);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt, hasSentInitialPrompt, messages.length]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        p: { xs: 1, sm: 2 },
      }}
    >
      {/* Messages Container */}
      <Box
        ref={chatContainerRef}
        sx={{
          flex: 1,
          overflowY: 'auto',
          p: { xs: 1, sm: 2 },
          mb: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        {messages.map((message, index) => (
          <Stack
            key={index}
            direction="row"
            spacing={2}
            sx={{
              justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
              alignItems: 'flex-start',
            }}
          >
            {message.role === 'assistant' && (
              <Avatar
                sx={{
                  bgcolor: '#000',
                  width: 32,
                  height: 32,
                }}
              >
                <Image
                  src="/images/logos/coatofarms.jpg"
                  alt="Coat of Arms"
                  width={24}
                  height={24}
                  style={{ objectFit: 'contain' }}
                />
              </Avatar>
            )}
            <Paper
              elevation={0}
              sx={{
                p: 2,
                maxWidth: '70%',
                backgroundColor:
                  message.role === 'user'
                    ? theme.palette.success.main
                    : theme.palette.mode === 'dark'
                    ? theme.palette.grey[800]
                    : theme.palette.background.paper,
                color:
                  message.role === 'user'
                    ? 'white'
                    : theme.palette.text.primary,
                borderRadius: '12px',
              }}
            >
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                {message.content}
              </Typography>
              {message.projectLinks && message.projectLinks.length > 0 && (
                <Stack spacing={1.5} sx={{ mt: 2.5 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    Explore Projects:
                  </Typography>
                  {message.projectLinks.map((link, idx) => (
                    <Box key={idx}>
                      <Link
                        href={`/browse/${link.projectId}`}
                        style={{ textDecoration: 'none' }}
                      >
                        <Button
                          variant="outlined"
                          size="small"
                          fullWidth
                          sx={{
                            textTransform: 'none',
                            borderColor: theme.palette.primary.main,
                            color: theme.palette.primary.main,
                            justifyContent: 'flex-start',
                            '&:hover': {
                              borderColor: theme.palette.primary.dark,
                              backgroundColor: theme.palette.primary.light + '20',
                            },
                          }}
                        >
                          {link.projectName}
                        </Button>
                      </Link>
                      {link.dataSources && link.dataSources.length > 0 && (
                        <Stack spacing={0.5} sx={{ mt: 1, ml: 1 }}>
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem', fontWeight: 500 }}>
                            Data Sources:
                          </Typography>
                          {link.dataSources.map((source, sourceIdx) => (
                            <Box key={sourceIdx}>
                              <Typography
                                variant="caption"
                                sx={{
                                  fontSize: '0.65rem',
                                  color: theme.palette.text.secondary,
                                  display: 'block',
                                }}
                              >
                                • {source.type}
                              </Typography>
                              {source.retrieved_from && (
                                <Box
                                  component="a"
                                  href={source.retrieved_from}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  sx={{
                                    display: 'block',
                                    mt: 0.25,
                                    ml: 1.5,
                                    fontSize: '0.65rem',
                                    color: theme.palette.primary.main,
                                    textDecoration: 'none',
                                    wordBreak: 'break-all',
                                    '&:hover': {
                                      textDecoration: 'underline',
                                    },
                                  }}
                                >
                                  {source.retrieved_from}
                                </Box>
                              )}
                              {source.links && source.links.length > 0 && (
                                <Stack spacing={0.25} sx={{ mt: 0.5, ml: 1.5 }}>
                                  {source.links.map((linkUrl, linkIdx) => (
                                    <Box
                                      key={linkIdx}
                                      component="a"
                                      href={linkUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      sx={{
                                        display: 'block',
                                        fontSize: '0.65rem',
                                        color: theme.palette.primary.main,
                                        textDecoration: 'none',
                                        wordBreak: 'break-all',
                                        '&:hover': {
                                          textDecoration: 'underline',
                                        },
                                      }}
                                    >
                                      {linkUrl}
                                    </Box>
                                  ))}
                                </Stack>
                              )}
                            </Box>
                          ))}
                        </Stack>
                      )}
                    </Box>
                  ))}
                </Stack>
              )}
              {message.timestamp && (
                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    mt: 1,
                    opacity: 0.7,
                  }}
                >
                  {message.timestamp.toLocaleTimeString()}
                </Typography>
              )}
            </Paper>
            {message.role === 'user' && (
              <Avatar
                sx={{
                  bgcolor: theme.palette.secondary.main,
                  width: 32,
                  height: 32,
                }}
              >
                <IconUser size={20} />
              </Avatar>
            )}
          </Stack>
        ))}
        {isLoading && (
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <Avatar
              sx={{
                bgcolor: '#000',
                width: 32,
                height: 32,
              }}
            >
              <Image
                src="/images/logos/coatofarms.jpg"
                alt="Coat of Arms"
                width={24}
                height={24}
                style={{ objectFit: 'contain' }}
              />
            </Avatar>
            <Paper
              elevation={0}
              sx={{
                p: 2,
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? theme.palette.grey[800]
                    : theme.palette.background.paper,
                borderRadius: '12px',
              }}
            >
              <CircularProgress size={20} />
            </Paper>
          </Stack>
        )}
        <div ref={messagesEndRef} />
      </Box>

      {/* Input Container */}
      <Paper
        elevation={3}
        sx={{
          p: 1.5,
          display: 'flex',
          gap: 1,
          alignItems: 'flex-end',
          borderRadius: '12px',
          mx: { xs: 1, sm: 2 },
          mb: { xs: 1, sm: 2 },
        }}
      >
        <TextField
          fullWidth
          multiline
          maxRows={4}
          placeholder="Ask a question about the government projects..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
          variant="outlined"
          size="small"
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: theme.palette.background.paper,
              borderRadius: '12px',
            },
          }}
        />
        <IconButton
          color="primary"
          onClick={() => handleSend()}
          disabled={!input.trim() || isLoading}
          sx={{
            mb: 0.5,
          }}
        >
          <IconSend size={20} />
        </IconButton>
      </Paper>
    </Box>
  );
};

export default ChatView;

