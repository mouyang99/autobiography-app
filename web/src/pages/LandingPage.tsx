import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  Mic as MicIcon,
  AutoAwesome as AIIcon,
  Timeline as TimelineIcon,
  MenuBook as BookIcon,
} from '@mui/icons-material';

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <MicIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Audio Recording',
      description: 'Record your stories with your voice. Automatic transcription makes it easy to capture memories.',
    },
    {
      icon: <AIIcon sx={{ fontSize: 48, color: 'secondary.main' }} />,
      title: 'AI Prompts',
      description: 'Get personalized questions that help you remember and share the details that matter.',
    },
    {
      icon: <TimelineIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Timeline',
      description: 'Visualize your life journey with an interactive timeline and historical context.',
    },
    {
      icon: <BookIcon sx={{ fontSize: 48, color: 'secondary.main' }} />,
      title: 'Export',
      description: 'Create beautiful PDF books or order premium hardcover editions with QR codes.',
    },
  ];

  return (
    <Box>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Autobiography App
          </Typography>
          <Button color="inherit" onClick={() => navigate('/login')}>
            Login
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate('/register')}
            sx={{ ml: 2 }}
          >
            Start Free
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ mt: 8, mb: 8 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h1" gutterBottom>
              Write Your Life Story
            </Typography>
            <Typography variant="h5" color="text.secondary" paragraph>
              Preserve your memories for generations to come with AI-powered prompts and easy recording.
            </Typography>
            <Box sx={{ mt: 4 }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/register')}
                sx={{ mr: 2 }}
              >
                Start Free
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/login')}
              >
                Watch Demo
              </Button>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                height: 400,
                bgcolor: 'grey.200',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography color="text.secondary">
                [Hero Image: Elderly person with photo album]
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Features Section */}
      <Box sx={{ bgcolor: 'background.paper', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" gutterBottom>
            Everything You Need
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            paragraph
            sx={{ mb: 6 }}
          >
            Powerful features to help you capture and preserve your life stories
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                    <Typography variant="h6" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container maxWidth="md" sx={{ my: 8, textAlign: 'center' }}>
        <Typography variant="h3" gutterBottom>
          Start Your Autobiography Today
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Join thousands preserving their memories
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/register')}
          sx={{ mt: 2 }}
        >
          Get Started Free
        </Button>
      </Container>

      {/* Footer */}
      <Box sx={{ bgcolor: 'grey.100', py: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            © 2025 Autobiography App. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
