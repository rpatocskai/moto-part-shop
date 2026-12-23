// src/components/Navbar.tsx
import { useCartStore } from '@/features/cart/store/useCartStore';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import TwoWheelerIcon from '@mui/icons-material/TwoWheeler';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  IconButton,
  InputBase,
  Toolbar,
  Typography,
  alpha,
} from '@mui/material';
import { useState, type FormEvent } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

export const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const cartItemsCount = useCartStore((state) => state.getTotalItems());

  // Az alkatrészek oldalon van saját nagy kereső, ott ne duplázzuk
  const showNavbarSearch = location.pathname !== '/products';

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: alpha('#121417', 0.94),
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        width: '100%',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 1.5, sm: 3 } }}>
        <Toolbar
          disableGutters
          sx={{
            gap: { xs: 0.75, sm: 2 },
            minHeight: { xs: 60, md: 72 },
            justifyContent: 'space-between',
          }}
        >
          {/* FŐOLDAL / LOGÓ */}
          <Box
            component={NavLink}
            to="/"
            end
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 1, sm: 1.5 },
              textDecoration: 'none',
              color: 'common.white',
              py: 0.6,
              px: { xs: 0.75, sm: 1.25 },
              borderRadius: 2,
              flexShrink: 1,
              minWidth: 0,
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.05)',
              },
              '&.active': {
                bgcolor: 'rgba(255, 87, 34, 0.12)',
                boxShadow: 'inset 0 0 0 1px rgba(255, 87, 34, 0.35)',
              },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'secondary.main',
                color: 'common.white',
                p: { xs: 0.65, sm: 0.9 },
                borderRadius: 1.5,
                flexShrink: 0,
              }}
            >
              <TwoWheelerIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="h6"
                noWrap
                sx={{
                  fontWeight: 800,
                  letterSpacing: '-0.5px',
                  lineHeight: 1.1,
                  fontSize: { xs: '0.95rem', sm: '1.25rem' },
                }}
              >
                MOTO
                <Box component="span" sx={{ color: 'secondary.main' }}>
                  PARTS
                </Box>
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  display: { xs: 'none', sm: 'block' },
                  color: 'grey.400',
                  letterSpacing: 1,
                  fontSize: '0.65rem',
                  textTransform: 'uppercase',
                }}
              >
                Főoldal
              </Typography>
            </Box>
          </Box>

          {/* Gyorskereső mező (asztali nézetben) */}
          {showNavbarSearch && (
            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                flexGrow: 1,
                maxWidth: 420,
                mx: 'auto',
                bgcolor: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 2.5,
                px: 1.5,
                py: 0.4,
                transition: 'all 0.2s ease',
                '&:focus-within': {
                  bgcolor: 'rgba(255, 255, 255, 0.12)',
                  borderColor: 'secondary.main',
                  boxShadow: '0 0 0 3px rgba(255, 87, 34, 0.15)',
                },
              }}
            >
              <SearchIcon sx={{ color: 'grey.400', mr: 1, fontSize: 20 }} />
              <InputBase
                placeholder="Keresés cikkszám (pl. HF204) vagy név alapján..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{
                  color: 'common.white',
                  fontSize: '0.875rem',
                  width: '100%',
                  '& input::placeholder': {
                    color: 'grey.400',
                    opacity: 1,
                  },
                }}
              />
            </Box>
          )}

          {/* Navigációs elemek és Kosár */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 0.75, sm: 1.5 },
              flexShrink: 0,
            }}
          >
            <Button
              component={NavLink}
              to="/products"
              sx={{
                position: 'relative',
                color: 'grey.300',
                fontWeight: 600,
                fontSize: { xs: '0.8rem', sm: '0.875rem' },
                px: { xs: 1.25, sm: 2 },
                py: 0.8,
                minWidth: 'auto',
                borderRadius: 2,
                transition: 'all 0.2s',
                '&:hover': {
                  color: 'common.white',
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                },
                '&.active': {
                  color: 'common.white',
                  bgcolor: 'rgba(255, 87, 34, 0.16)',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 4,
                    left: '25%',
                    width: '50%',
                    height: 3,
                    borderRadius: 2,
                    bgcolor: 'secondary.main',
                  },
                },
              }}
            >
              Alkatrészek
            </Button>

            <IconButton
              component={NavLink}
              to="/cart"
              aria-label="Kosár megnyitása"
              sx={{
                color: 'common.white',
                bgcolor: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 2,
                p: { xs: 0.9, sm: 1.1 },
                transition: 'all 0.2s',
                '&:hover': {
                  bgcolor: 'rgba(255, 87, 34, 0.85)',
                  borderColor: 'secondary.main',
                },
                '&.active': {
                  bgcolor: 'secondary.main',
                  borderColor: 'secondary.main',
                  boxShadow: '0 0 0 3px rgba(255, 87, 34, 0.35)',
                },
              }}
            >
              <Badge
                badgeContent={cartItemsCount}
                color="secondary"
                sx={{
                  '& .MuiBadge-badge': {
                    fontWeight: 700,
                    bgcolor: 'common.white',
                    color: 'primary.main',
                  },
                }}
              >
                <ShoppingCartOutlinedIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
