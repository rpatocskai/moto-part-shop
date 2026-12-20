import { AppBar, Box, Button, Container, Stack, Toolbar, Typography } from '@mui/material';
import { Outlet, Link as RouterLink } from 'react-router-dom';

export const AdminLayout = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static" color="secondary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Szülői Admin Felület
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button color="inherit" component={RouterLink} to="/admin/orders">
              Rendelések
            </Button>
            <Button color="inherit" component={RouterLink} to="/admin/stock">
              Készletkezelő
            </Button>
            <Button color="inherit" component={RouterLink} to="/">
              Vissza a boltba
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container component="main" maxWidth="lg" sx={{ flexGrow: 1, py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
};
