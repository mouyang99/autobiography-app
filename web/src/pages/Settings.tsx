import { useSelector } from 'react-redux';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Divider,
} from '@mui/material';
import { RootState } from '../store';

export default function Settings() {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Profile Information
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField
              label="Name"
              fullWidth
              defaultValue={user?.name || ''}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label="Email"
              fullWidth
              disabled
              defaultValue={user?.email || ''}
            />
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained">Save Changes</Button>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Subscription
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Current Plan: <strong>{user?.subscription_tier || 'Free'}</strong>
        </Typography>
        <Button variant="outlined">Upgrade to Premium</Button>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom color="error">
          Danger Zone
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Typography variant="body2" color="text.secondary" paragraph>
          Permanently delete your account and all associated data
        </Typography>
        <Button variant="outlined" color="error">
          Delete Account
        </Button>
      </Paper>
    </Box>
  );
}
