import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Paper,
  Chip,
} from '@mui/material';
import {
  AutoAwesome as AIIcon,
  Create as CreateIcon,
  Timeline as TimelineIcon,
  Photo as PhotoIcon,
} from '@mui/icons-material';
import { fetchStories } from '../store/storiesSlice';
import { RootState, AppDispatch } from '../store';
import { api } from '../services/api';

export default function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { stories } = useSelector((state: RootState) => state.stories);
  const [dailyPrompt, setDailyPrompt] = useState<any>(null);

  useEffect(() => {
    dispatch(fetchStories({ limit: 5 }));
    loadDailyPrompt();
  }, [dispatch]);

  const loadDailyPrompt = async () => {
    try {
      const response = await api.get('/ai/daily-prompt');
      setDailyPrompt(response.data);
    } catch (error) {
      console.error('Failed to load daily prompt', error);
    }
  };

  const stats = [
    { label: 'Stories', value: stories.length, icon: <CreateIcon />, color: 'primary' },
    { label: 'Timeline Events', value: 0, icon: <TimelineIcon />, color: 'secondary' },
    { label: 'Media Files', value: 0, icon: <PhotoIcon />, color: 'primary' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Welcome back, {user?.name || 'there'}!
      </Typography>

      {/* Daily Prompt */}
      {dailyPrompt && (
        <Paper
          elevation={2}
          sx={{
            p: 3,
            mb: 3,
            background: 'linear-gradient(135deg, #8B6F47 0%, #A8896F 100%)',
            color: 'white',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <AIIcon sx={{ fontSize: 32 }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" gutterBottom>
                Today's Prompt
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                {dailyPrompt.question}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="contained"
                  color="inherit"
                  onClick={() => navigate('/app/stories/new')}
                >
                  Start Writing
                </Button>
                <Button variant="outlined" color="inherit">
                  Skip for Today
                </Button>
              </Box>
            </Box>
          </Box>
        </Paper>
      )}

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={4} key={index}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      bgcolor: `${stat.color}.light`,
                      p: 1.5,
                      borderRadius: 2,
                      display: 'flex',
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box>
                    <Typography variant="h4">{stat.value}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Recent Stories */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h5">Recent Stories</Typography>
          <Button onClick={() => navigate('/app/stories')}>View All →</Button>
        </Box>

        {stories.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No stories yet
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Start your autobiography journey by creating your first story
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/app/stories/new')}
            >
              Create Your First Story
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={2}>
            {stories.slice(0, 3).map((story) => (
              <Grid item xs={12} md={4} key={story.id}>
                <Card
                  sx={{
                    cursor: 'pointer',
                    '&:hover': { boxShadow: 4 },
                    transition: 'box-shadow 0.3s',
                  }}
                  onClick={() => navigate(`/app/stories/${story.id}/edit`)}
                >
                  <CardContent>
                    <Typography variant="h6" gutterBottom noWrap>
                      {story.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mb: 1,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                      }}
                    >
                      {story.content || 'No content yet'}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {story.category && (
                        <Chip label={story.category} size="small" />
                      )}
                      {story.date && (
                        <Typography variant="caption" color="text.secondary">
                          {new Date(story.date).toLocaleDateString()}
                        </Typography>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Quick Actions */}
      <Box>
        <Typography variant="h5" gutterBottom>
          Quick Actions
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Button
              variant="outlined"
              fullWidth
              size="large"
              startIcon={<CreateIcon />}
              onClick={() => navigate('/app/stories/new')}
            >
              Write Story
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              variant="outlined"
              fullWidth
              size="large"
              startIcon={<PhotoIcon />}
              onClick={() => navigate('/app/media')}
            >
              Upload Photo
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              variant="outlined"
              fullWidth
              size="large"
              startIcon={<TimelineIcon />}
              onClick={() => navigate('/app/timeline')}
            >
              View Timeline
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
