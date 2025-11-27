import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import { topicsApi } from '../services/api';

const CreateTopicsPage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      await topicsApi.createTopic({ title, description });
      setSuccessMessage('Topic saved successfully.');
      setTitle('');
      setDescription('');
    } catch (error: any) {
      const apiError = error?.response?.data?.detail || 'Failed to save topic. Please try again.';
      setErrorMessage(apiError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Paper sx={{ p: 4 }} elevation={3}>
          <Typography variant="h4" gutterBottom>
            Create a Topic
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Provide a descriptive title and a detailed description for the new topic.
          </Typography>

          {successMessage && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {successMessage}
            </Alert>
          )}

          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {errorMessage}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Topic Title"
              fullWidth
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              sx={{ mb: 3 }}
            />
            <TextField
              label="Topic Description"
              fullWidth
              multiline
              minRows={6}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              sx={{ mb: 3 }}
              placeholder="Describe the topic, key concepts, and anything else the learners should cover."
            />
            <Button type="submit" variant="contained" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Topic'}
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default CreateTopicsPage;
