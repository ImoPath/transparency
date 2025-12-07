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

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}

interface ProjectChatProps {
  projectId: string;
  projectName: string;
}

const ProjectChat: React.FC<ProjectChatProps> = ({ projectId, projectName }) => {
  const theme = useTheme();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hello! I'm your AI assistant for "${projectName}". I can help you answer questions about this specific project, including its budget, timeline, progress, location, and any other details. What would you like to know?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch(`/api/projects/${projectId}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      if (data.status === 200 && data.data) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: data.data.content,
          timestamp: new Date(),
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
        minHeight: 500,
      }}
    >
      <Typography variant="h6" fontWeight={600} mb={1}>
        Project Chat
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        Ask questions about this project
      </Typography>

      {/* Messages Container */}
      <Paper
        ref={chatContainerRef}
        elevation={1}
        sx={{
          flex: 1,
          overflowY: 'auto',
          p: 2,
          mb: 2,
          backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[900] : theme.palette.grey[50],
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          minHeight: 400,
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
                    ? theme.palette.primary.main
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
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                {message.content}
              </Typography>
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
      </Paper>

      {/* Input Container */}
      <Paper
        elevation={2}
        sx={{
          p: 1,
          display: 'flex',
          gap: 1,
          alignItems: 'flex-end',
          borderRadius: '12px',
        }}
      >
        <TextField
          fullWidth
          multiline
          maxRows={4}
          placeholder="Ask a question about this project..."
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
          onClick={handleSend}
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

export default ProjectChat;

