import { Box, Typography, Paper, Button } from '@mui/material';
import { CloudUpload as UploadIcon } from '@mui/icons-material';

export default function MediaLibrary() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Media Library
      </Typography>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <UploadIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No media files yet
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          Upload photos, audio recordings, and videos to enhance your stories
        </Typography>
        <Button variant="contained" startIcon={<UploadIcon />}>
          Upload Media
        </Button>
      </Paper>
    </Box>
  );
}
