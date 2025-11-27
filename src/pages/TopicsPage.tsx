import React, { useState } from 'react';
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography
} from '@mui/material';

const TopicsPage: React.FC = () => {
  const [topicDescription, setTopicDescription] = useState('');
  const [submittedDescription, setSubmittedDescription] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedDescription(topicDescription.trim());
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Paper sx={{ p: 4 }} elevation={3}>
          <Typography variant="h4" gutterBottom>
            Topics
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Enter a detailed description of the topic you want to create.
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              id="topic-description"
              label="Topic Description"
              placeholder="e.g. Discussing future travel plans with a friend"
              multiline
              minRows={5}
              fullWidth
              value={topicDescription}
              onChange={(e) => setTopicDescription(e.target.value)}
              sx={{ mb: 3 }}
            />
            <Button type="submit" variant="contained">
              Save Topic Description
            </Button>
          </Box>
          {submittedDescription && (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom>
                Last submitted description
              </Typography>
              <Paper variant="outlined" sx={{ p: 2, whiteSpace: 'pre-wrap' }}>
                {submittedDescription}
              </Paper>
            </Box>
          )}
        </Paper>
      </Box>
    </Container>
  );
};

export default TopicsPage;
