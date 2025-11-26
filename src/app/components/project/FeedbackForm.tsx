"use client";

import React, { useState, useRef } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Stack,
  IconButton,
  Chip,
  Alert,
  useTheme,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import {
  IconPhoto,
  IconVideo,
  IconFile,
  IconX,
  IconSend,
  IconUpload,
} from '@tabler/icons-react';

interface FeedbackFormProps {
  projectId: string;
  projectName: string;
}

interface MediaFile {
  id: string;
  file: File;
  type: 'image' | 'video' | 'document';
  preview?: string;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ projectId, projectName }) => {
  const theme = useTheme();
  const [feedback, setFeedback] = useState('');
  const [subject, setSubject] = useState('');
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video' | 'document') => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const id = `${Date.now()}-${Math.random()}`;
      const mediaFile: MediaFile = {
        id,
        file,
        type,
      };

      // Create preview for images
      if (type === 'image') {
        const reader = new FileReader();
        reader.onloadend = () => {
          setMediaFiles((prev) =>
            prev.map((mf) => (mf.id === id ? { ...mf, preview: reader.result as string } : mf))
          );
        };
        reader.readAsDataURL(file);
      }

      setMediaFiles((prev) => [...prev, mediaFile]);
    });

    // Reset input
    if (event.target) {
      event.target.value = '';
    }
  };

  const handleRemoveFile = (id: string) => {
    setMediaFiles((prev) => prev.filter((file) => file.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!feedback.trim() && !subject.trim()) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Create FormData to send files
      const formData = new FormData();
      formData.append('subject', subject);
      formData.append('feedback', feedback);
      formData.append('projectName', projectName);

      // Append all files
      mediaFiles.forEach((mediaFile, index) => {
        formData.append(`file_${index}`, mediaFile.file);
      });

      // Submit to API
      const response = await fetch(`/api/projects/${projectId}/feedback`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.status === 200) {
        setSubmitStatus('success');
        // Reset form after success
        setTimeout(() => {
          setFeedback('');
          setSubject('');
          setMediaFiles([]);
          setSubmitStatus(null);
        }, 3000);
      } else {
        console.error('API Error:', data);
        throw new Error(data.msg || data.error || 'Failed to submit feedback');
      }
    } catch (error: any) {
      console.error('Error submitting feedback:', error);
      setSubmitStatus('error');
      // Store error message for display
      const errorMessage = error.message || 'Failed to submit feedback. Please check the console for details.';
      console.error('Feedback submission error details:', errorMessage);
      // Show error message
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box>
      <Typography variant="h6" fontWeight={600} mb={1}>
        Submit Feedback
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Share your thoughts, concerns, or suggestions about "{projectName}". You can include images, videos, or documents to support your feedback.
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={3}>
          {/* Subject Field */}
          <TextField
            label="Subject (Optional)"
            placeholder="Brief summary of your feedback"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            fullWidth
            variant="outlined"
          />

          {/* Feedback Text Area */}
          <TextField
            label="Your Feedback"
            placeholder="Describe your feedback, concerns, or suggestions..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            fullWidth
            multiline
            rows={6}
            required
            variant="outlined"
            helperText="Please provide detailed feedback about the project"
          />

          {/* Media Upload Section */}
          <Paper
            elevation={0}
            sx={{
              p: 2,
              backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.grey[50],
              borderRadius: 2,
            }}
          >
            <Typography variant="subtitle2" fontWeight={600} mb={2}>
              Attach Media (Optional)
            </Typography>
            <Stack direction="row" spacing={2} flexWrap="wrap">
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                multiple
                style={{ display: 'none' }}
                onChange={(e) => handleFileSelect(e, 'image')}
              />
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                multiple
                style={{ display: 'none' }}
                onChange={(e) => handleFileSelect(e, 'video')}
              />
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                multiple
                style={{ display: 'none' }}
                onChange={(e) => handleFileSelect(e, 'document')}
              />

              <Button
                variant="outlined"
                startIcon={<IconPhoto size={18} />}
                onClick={() => imageInputRef.current?.click()}
                size="small"
              >
                Add Images
              </Button>
              <Button
                variant="outlined"
                startIcon={<IconVideo size={18} />}
                onClick={() => videoInputRef.current?.click()}
                size="small"
              >
                Add Videos
              </Button>
              <Button
                variant="outlined"
                startIcon={<IconFile size={18} />}
                onClick={() => fileInputRef.current?.click()}
                size="small"
              >
                Add Documents
              </Button>
            </Stack>

            {/* Display Selected Files */}
            {mediaFiles.length > 0 && (
              <Box mt={3}>
                <Typography variant="body2" color="text.secondary" mb={1}>
                  Attached Files ({mediaFiles.length})
                </Typography>
                <Grid container spacing={2}>
                  {mediaFiles.map((mediaFile) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={mediaFile.id}>
                      <Card>
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                          {mediaFile.type === 'image' && mediaFile.preview && (
                            <Box
                              sx={{
                                width: '100%',
                                height: 120,
                                mb: 1,
                                borderRadius: 1,
                                overflow: 'hidden',
                                position: 'relative',
                              }}
                            >
                              <img
                                src={mediaFile.preview}
                                alt="Preview"
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                }}
                              />
                            </Box>
                          )}
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              <Typography
                                variant="body2"
                                fontWeight={500}
                                noWrap
                                sx={{ mb: 0.5 }}
                              >
                                {mediaFile.file.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {formatFileSize(mediaFile.file.size)}
                              </Typography>
                            </Box>
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveFile(mediaFile.id)}
                              color="error"
                            >
                              <IconX size={18} />
                            </IconButton>
                          </Stack>
                          <Chip
                            label={mediaFile.type}
                            size="small"
                            sx={{ mt: 1 }}
                            color={
                              mediaFile.type === 'image'
                                ? 'primary'
                                : mediaFile.type === 'video'
                                ? 'secondary'
                                : 'default'
                            }
                          />
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </Paper>

          {/* Submit Status */}
          {submitStatus === 'success' && (
            <Alert severity="success">
              Thank you for your feedback! Your submission has been received and an email has been sent to the administrator.
            </Alert>
          )}
          {submitStatus === 'error' && (
            <Alert severity="error">
              Failed to submit feedback. Please try again or ensure you have provided at least some feedback.
            </Alert>
          )}

          {/* Submit Button */}
          <Stack direction="row" justifyContent="flex-end" spacing={2}>
            <Button
              variant="outlined"
              onClick={() => {
                setFeedback('');
                setSubject('');
                setMediaFiles([]);
                setSubmitStatus(null);
              }}
              disabled={isSubmitting}
            >
              Clear
            </Button>
            <Button
              type="submit"
              variant="contained"
              startIcon={<IconSend size={18} />}
              disabled={isSubmitting || (!feedback.trim() && !subject.trim())}
              sx={{ minWidth: 120 }}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
            </Button>
          </Stack>
        </Stack>
      </form>
    </Box>
  );
};

export default FeedbackForm;

