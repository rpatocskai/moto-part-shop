import { Alert, Box, CircularProgress, Typography } from '@mui/material';

export const LoadingState = ({ message = 'Betöltés folyamatban...' }: { message?: string }) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      py: 8,
      gap: 2,
    }}
  >
    <CircularProgress />
    <Typography variant="body2" color="text.secondary">
      {message}
    </Typography>
  </Box>
);

export const ErrorState = ({
  message = 'Hiba történt az adatok betöltésekor. Kérjük, próbáld újra később.',
}: {
  message?: string;
}) => (
  <Alert severity="error" sx={{ my: 2 }}>
    {message}
  </Alert>
);
