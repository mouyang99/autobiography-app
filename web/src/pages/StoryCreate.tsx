import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Grid,
  MenuItem,
  Chip,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
} from '@mui/material';
import { Save as SaveIcon, Publish as PublishIcon, AutoAwesome as AIIcon } from '@mui/icons-material';
import { createStory } from '../store/storiesSlice';
import { AppDispatch } from '../store';
import { api } from '../services/api';
import AudioRecorder from '../components/AudioRecorder';

const categories = [
  'Childhood',
  'Education',
  'Career',
  'Family',
  'Travel',
  'Hobbies',
  'Relationships',
  'Health',
  'Achievements',
  'Challenges',
  'Other',
];

export default function StoryCreate() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    date: '',
    category: '',
  });
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAIDialog, setShowAIDialog] = useState(false);
  const [aiQuestions, setAiQuestions] = useState<any[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      setTags([...tags, tagInput]);
      setTagInput('');
    }
  };

  const handleDeleteTag = (tagToDelete: string) => {
    setTags(tags.filter((tag) => tag !== tagToDelete));
  };

  const handleAudioRecorded = (blob: Blob, url: string) => {
    setAudioBlob(blob);
  };

  const handleAudioUpload = async (blob: Blob) => {
    try {
      const formData = new FormData();
      formData.append('file', blob, 'recording.webm');
      formData.append('type', 'audio');

      await api.post('/media/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to upload audio', err);
      throw err;
    }
  };

  const handleGetAIQuestions = async () => {
    setShowAIDialog(true);
    setLoadingQuestions(true);
    try {
      const response = await api.post('/ai/generate-questions', {
        category: formData.category,
        context: formData.content,
      });
      setAiQuestions(response.data);
    } catch (err) {
      console.error('Failed to load AI questions', err);
      setAiQuestions([]);
    } finally {
      setLoadingQuestions(false);
    }
  };

  const handleSubmit = async (isPublished: boolean) => {
    if (!formData.title) {
      setError('Title is required');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await dispatch(
        createStory({
          title: formData.title,
          content: formData.content || undefined,
          date: formData.date || undefined,
          category: formData.category || undefined,
          tags: tags.length > 0 ? tags : undefined,
        })
      ).unwrap();

      navigate('/app/stories');
    } catch (err: any) {
      setError(err.message || 'Failed to create story');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4">New Story</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<SaveIcon />}
            onClick={() => handleSubmit(false)}
            disabled={loading}
          >
            Save Draft
          </Button>
          <Button
            variant="contained"
            startIcon={<PublishIcon />}
            onClick={() => handleSubmit(true)}
            disabled={loading}
          >
            Publish
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              label="Title"
              name="title"
              fullWidth
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="Give your story a title..."
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Date"
              name="date"
              type="date"
              fullWidth
              value={formData.date}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Category"
              name="category"
              select
              fullWidth
              value={formData.category}
              onChange={handleChange}
            >
              {categories.map((category) => (
                <MenuItem key={category} value={category.toLowerCase()}>
                  {category}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Content"
              name="content"
              multiline
              rows={12}
              fullWidth
              value={formData.content}
              onChange={handleChange}
              placeholder="Start writing your story... You can describe events, people, feelings, and anything else you remember."
            />
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle2" gutterBottom>
              Tags
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 1, flexWrap: 'wrap' }}>
              {tags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  onDelete={() => handleDeleteTag(tag)}
                  size="small"
                />
              ))}
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                size="small"
                placeholder="Add a tag..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
              />
              <Button onClick={handleAddTag}>Add Tag</Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Audio Recording */}
      <Box sx={{ mt: 3 }}>
        <AudioRecorder onAudioRecorded={handleAudioRecorded} onUpload={handleAudioUpload} />
      </Box>

      {uploadSuccess && (
        <Alert severity="success" sx={{ mt: 2 }}>
          Audio uploaded successfully!
        </Alert>
      )}

      <Paper sx={{ p: 3, mt: 3, bgcolor: 'grey.50' }}>
        <Typography variant="h6" gutterBottom>
          Need Help?
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          Try our AI-powered prompts to help you remember details and expand your story.
        </Typography>
        <Button variant="outlined" size="small" startIcon={<AIIcon />} onClick={handleGetAIQuestions}>
          Get AI Questions
        </Button>
      </Paper>

      {/* AI Questions Dialog */}
      <Dialog open={showAIDialog} onClose={() => setShowAIDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AIIcon color="primary" />
            AI-Powered Story Prompts
          </Box>
        </DialogTitle>
        <DialogContent>
          {loadingQuestions ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
              <CircularProgress />
            </Box>
          ) : aiQuestions.length > 0 ? (
            <List>
              {aiQuestions.map((q, index) => (
                <ListItem key={index} sx={{ flexDirection: 'column', alignItems: 'flex-start', mb: 2 }}>
                  <ListItemText
                    primary={q.question}
                    primaryTypographyProps={{ variant: 'h6', gutterBottom: true }}
                  />
                  {q.follow_ups && q.follow_ups.length > 0 && (
                    <Box sx={{ pl: 2, mt: 1 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Follow-up questions:
                      </Typography>
                      <List dense>
                        {q.follow_ups.map((followUp: string, fIndex: number) => (
                          <ListItem key={fIndex} sx={{ py: 0.5 }}>
                            <Typography variant="body2" color="text.secondary">
                              • {followUp}
                            </Typography>
                          </ListItem>
                        ))}
                      </List>
                    </Box>
                  )}
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography variant="body2" color="text.secondary">
              No questions available. Try adding more content to your story first.
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowAIDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
