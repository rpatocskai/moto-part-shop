// src/components/layout/MainLayout.tsx
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { Box, Breadcrumbs, Container, Link, Typography } from '@mui/material';
import { useEffect } from 'react';
import { Outlet, Link as RouterLink, useLocation } from 'react-router-dom';

const routeNameMap: Record<string, string> = {
  products: 'Alkatrészek',
  cart: 'Kosár',
  checkout: 'Pénztár',
  aszf: 'ÁSZF',
  adatvedelem: 'Adatkezelési tájékoztató',
  impresszum: 'Impresszum',
  elallas: '14 napos elállási nyilatkozat',
};

export const MainLayout = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Oldalváltáskor (pl. Főoldalra kattintáskor) mindig az oldal tetejére ugrik
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh', // Mobil böngésző címsor-barát magasság
        width: '100%',
        overflowX: 'hidden', // Semmi nem lóghat ki oldalra
      }}
    >
      <Navbar />

      {/* Morzsamenü sáv – csak aloldalakon */}
      {pathnames.length > 0 && (
        <Box
          sx={{
            bgcolor: 'common.white',
            borderBottom: '1px solid',
            borderColor: 'divider',
            py: 1.25,
          }}
        >
          <Container maxWidth="lg">
            <Breadcrumbs
              separator={<NavigateNextIcon fontSize="small" sx={{ color: 'text.disabled' }} />}
              aria-label="breadcrumb"
              sx={{
                '& .MuiBreadcrumbs-ol': {
                  flexWrap: 'wrap', // Keskeny mobilon is szépen törik, nem lóg ki
                },
              }}
            >
              <Link
                component={RouterLink}
                to="/"
                underline="hover"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  color: 'text.secondary',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                }}
              >
                <HomeRoundedIcon fontSize="small" />
                Főoldal
              </Link>

              {pathnames.map((value, index) => {
                const last = index === pathnames.length - 1;
                const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                const label = routeNameMap[value] || decodeURIComponent(value);

                return last ? (
                  <Typography
                    key={to}
                    sx={{
                      color: 'secondary.main',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      textTransform: 'capitalize',
                    }}
                  >
                    {label}
                  </Typography>
                ) : (
                  <Link
                    key={to}
                    component={RouterLink}
                    to={to}
                    underline="hover"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.85rem',
                      fontWeight: 500,
                    }}
                  >
                    {label}
                  </Link>
                );
              })}
            </Breadcrumbs>
          </Container>
        </Box>
      )}

      {/* Fő tartalom – mobilon kisebb paddinggal, hogy jól elférjen */}
      <Container
        component="main"
        maxWidth="lg"
        sx={{
          flexGrow: 1,
          py: { xs: 2.5, md: 4 },
          px: { xs: 2, sm: 3 },
          width: '100%',
        }}
      >
        <Outlet />
      </Container>

      <Footer />
    </Box>
  );
};
