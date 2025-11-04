import { Box, Typography, Paper } from '@mui/material';

export default function Timeline() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Timeline
      </Typography>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          Timeline Feature Coming Soon
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          Visualize your life journey with an interactive timeline
        </Typography>
      </Paper>
    </Box>
  );
}
