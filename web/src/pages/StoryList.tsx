import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Button,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  CircularProgress,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { fetchStories } from '../store/storiesSlice';
import { RootState, AppDispatch } from '../store';

export default function StoryList() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { stories, loading } = useSelector((state: RootState) => state.stories);

  useEffect(() => {
    dispatch(fetchStories({ limit: 100 }));
  }, [dispatch]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4">My Stories</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/app/stories/new')}
        >
          New Story
        </Button>
      </Box>

      {stories.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h5" color="text.secondary" gutterBottom>
            No stories yet
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Start your autobiography journey by creating your first story
          </Typography>
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={() => navigate('/app/stories/new')}
          >
            Create Your First Story
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {stories.map((story) => (
            <Grid item xs={12} md={6} lg={4} key={story.id}>
              <Card
                sx={{
                  cursor: 'pointer',
                  height: '100%',
                  '&:hover': { boxShadow: 4 },
                  transition: 'box-shadow 0.3s',
                }}
                onClick={() => navigate(`/app/stories/${story.id}/edit`)}
              >
                <CardContent>
                  <Typography variant="h6" gutterBottom noWrap>
                    {story.title}
                  </Typography>
                  {story.date && (
                    <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                      {new Date(story.date).toLocaleDateString()}
                    </Typography>
                  )}
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: 2,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                    }}
                  >
                    {story.content || 'No content yet'}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {story.category && (
                      <Chip label={story.category} size="small" color="primary" variant="outlined" />
                    )}
                    {story.tags?.map((tag) => (
                      <Chip key={tag} label={tag} size="small" variant="outlined" />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
