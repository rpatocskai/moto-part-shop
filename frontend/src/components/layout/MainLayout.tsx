import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import { Outlet, Link as RouterLink } from 'react-router-dom';

export const MainLayout = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Felső navigáció */}
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit', fontWeight: 700 }}
          >
            Motoralkatrész Webshop
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Button color="inherit" component={RouterLink} to="/products">
              Alkatrészek
            </Button>
            <Button color="inherit" component={RouterLink} to="/cart">
              Kosár
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Oldal tartalma */}
      <Container component="main" maxWidth="lg" sx={{ flexGrow: 1, py: 4 }}>
        <Outlet />
      </Container>

      {/* Kötelező magyar jogi linkeket tartalmazó lábléc */}
      <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', bgcolor: 'grey.200' }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Button size="small" component={RouterLink} to="/aszf">
              ÁSZF
            </Button>
            <Button size="small" component={RouterLink} to="/adatvedelem">
              Adatkezelési tájékoztató
            </Button>
            <Button size="small" component={RouterLink} to="/impresszum">
              Impresszum
            </Button>
            <Button size="small" component={RouterLink} to="/elallas">
              14 napos elállási nyilatkozat
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};
