import { useCartStore } from '@/features/cart/store/useCartStore';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { MOCK_PRODUCTS } from '@/features/products/types/api/mockProducts';
import { type Product } from '@/features/products/types/product.types';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BoltIcon from '@mui/icons-material/Bolt';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import SearchIcon from '@mui/icons-material/Search';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import { Box, Button, Chip, InputAdornment, Paper, TextField, Typography } from '@mui/material';
import { useState, type FormEvent } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

const QUICK_CATEGORIES = [
  { label: 'Olajszűrők', query: 'olajszűrő' },
  { label: 'Fékbetétek', query: 'fékbetét' },
  { label: 'Gyújtógyertyák', query: 'gyújtógyertya' },
  { label: 'Láncszettek', query: 'láncszett' },
  { label: 'Hiflofiltro', query: 'Hiflofiltro' },
  { label: 'Brembo', query: 'Brembo' },
  { label: 'NGK', query: 'NGK' },
  { label: 'DID', query: 'DID' },
];

export const HomePage = () => {
  const [heroSearch, setHeroSearch] = useState('');
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate(`/products?search=${encodeURIComponent(heroSearch.trim())}`);
    } else {
      navigate('/products');
    }
  };

  const handleAddToCart = (product: Product) => {
    addItem(product, 1);
  };

  // A főoldalon az első 4 terméket mutatjuk kiemeltként
  const featuredProducts = MOCK_PRODUCTS.slice(0, 4);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 4, md: 6 } }}>
      {/* 1. MODERN HERO SZEKCIÓ (Sötét karbon + narancs glow + azonnali kereső) */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: { xs: 3, md: 4 },
          bgcolor: '#121417',
          color: 'common.white',
          p: { xs: 3, sm: 5, md: 6 },
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 20px 40px -15px rgba(18, 20, 23, 0.35)',
        }}
      >
        {/* Dekoratív narancssárga fényhatás (Glow) a háttérben */}
        <Box
          sx={{
            position: 'absolute',
            top: -120,
            right: -120,
            width: { xs: 260, md: 420 },
            height: { xs: 260, md: 420 },
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,87,34,0.28) 0%, rgba(255,87,34,0) 70%)',
            pointerEvents: 'none',
          }}
        />

        <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 720 }}>
          {/* Felső jelvény */}
          <Chip
            icon={<BoltIcon sx={{ color: '#ff5722 !important', fontSize: 18 }} />}
            label="Valós bolti készlet • Azonnali csomagfeladás"
            size="small"
            sx={{
              mb: 2.5,
              bgcolor: 'rgba(255, 87, 34, 0.14)',
              color: '#ff8a65',
              border: '1px solid rgba(255, 87, 34, 0.35)',
              fontWeight: 700,
              fontSize: '0.75rem',
            }}
          />

          {/* Fő címsor */}
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 900,
              letterSpacing: '-0.8px',
              lineHeight: 1.12,
              fontSize: { xs: '1.85rem', sm: '2.65rem', md: '3.25rem' },
              mb: 2,
            }}
          >
            Minőségi motoralkatrészek{' '}
            <Box component="span" sx={{ color: 'secondary.main' }}>
              közvetlenül raktárról.
            </Box>
          </Typography>

          {/* Rövid, ütős bemutatkozó szöveg */}
          <Typography
            variant="body1"
            sx={{
              color: 'grey.400',
              fontSize: { xs: '0.95rem', sm: '1.1rem' },
              lineHeight: 1.6,
              mb: 3.5,
              maxWidth: 600,
            }}
          >
            Gyári és prémium utángyártott kopóalkatrészek (Hiflofiltro, Brembo, NGK, DID) saját
            üzletünk készletéről. Keress cikkszámra vagy böngéssz a kínálatban!
          </Typography>

          {/* Beépített gyorskereső + CTA gomb */}
          <Box
            component="form"
            onSubmit={handleHeroSearch}
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 1.5,
              maxWidth: 620,
            }}
          >
            <TextField
              fullWidth
              placeholder="Írd be a cikkszámot (pl. HF204) vagy alkatrész nevét..."
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: 'grey.400' }} />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                  color: 'common.white',
                  borderRadius: 2.5,
                  height: 52,
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.16)' },
                  '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.35)' },
                  '&.Mui-focused fieldset': { borderColor: 'secondary.main' },
                },
                '& input::placeholder': { color: 'grey.400', opacity: 1 },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              color="secondary"
              endIcon={<ArrowForwardIcon />}
              sx={{
                height: 52,
                px: 3.5,
                borderRadius: 2.5,
                fontWeight: 800,
                fontSize: '0.95rem',
                flexShrink: 0,
                boxShadow: '0 8px 20px rgba(255, 87, 34, 0.35)',
              }}
            >
              Alkatrészek
            </Button>
          </Box>

          {/* Kattintható gyors-kategóriák és márkák */}
          <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
            <Typography variant="caption" sx={{ color: 'grey.500', fontWeight: 600, mr: 0.5 }}>
              Népszerű keresések:
            </Typography>
            {QUICK_CATEGORIES.map((item) => (
              <Chip
                key={item.label}
                label={item.label}
                size="small"
                clickable
                onClick={() => navigate(`/products?search=${encodeURIComponent(item.query)}`)}
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.06)',
                  color: 'grey.300',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                  '&:hover': {
                    bgcolor: 'secondary.main',
                    color: 'common.white',
                    borderColor: 'secondary.main',
                  },
                }}
              />
            ))}
          </Box>
        </Box>
      </Box>

      {/* 2. DIVATOS BENTO GRID – Miért érdemes nálunk vásárolni? */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: { xs: 2, md: 2.5 },
        }}
      >
        {/* 1. Kártya */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3 },
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'common.white',
            display: 'flex',
            flexDirection: 'column',
            gap: 1.25,
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              bgcolor: 'rgba(255, 87, 34, 0.1)',
              color: 'secondary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Inventory2OutlinedIcon />
          </Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'primary.main' }}>
            Valós, saját raktárkészlet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Minden raktáron jelzett alkatrész fizikailag is elérhető üzletünkben – nincs hetekig
            tartó külső beszállítói várakozás.
          </Typography>
        </Paper>

        {/* 2. Kártya */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3 },
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'common.white',
            display: 'flex',
            flexDirection: 'column',
            gap: 1.25,
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              bgcolor: 'rgba(46, 125, 50, 0.1)',
              color: 'success.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LocalShippingOutlinedIcon />
          </Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'primary.main' }}>
            Rugalmas átvétel és szállítás
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Kérd csomagodat <strong>GLS</strong>, <strong>MPL</strong> vagy <strong>Foxpost</strong>{' '}
            automatába utánvéttel, vagy vedd át ingyenesen a boltban.
          </Typography>
        </Paper>

        {/* 3. Kártya */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3 },
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'common.white',
            display: 'flex',
            flexDirection: 'column',
            gap: 1.25,
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              bgcolor: 'rgba(18, 20, 23, 0.08)',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <VerifiedOutlinedIcon />
          </Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'primary.main' }}>
            Gyári cikkszám (OEM) keresés
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Tudod a gyári referencia számot? Írd be a keresőbe, és azonnal megtalálod a pontosan
            illeszkedő szűrőt, fékbetétet vagy gyertyát.
          </Typography>
        </Paper>
      </Box>

      {/* 3. KIEMELT KOPÓALKATRÉSZEK SZEKCIÓ */}
      <Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1.5,
            mb: 2.5,
            pl: 1.75,
            borderLeft: '4px solid',
            borderColor: 'secondary.main',
          }}
        >
          <Box>
            <Typography
              variant="h5"
              component="h2"
              sx={{
                fontWeight: 800,
                color: 'primary.main',
                fontSize: { xs: '1.25rem', md: '1.6rem' },
              }}
            >
              Kiemelt kopóalkatrészek
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ display: { xs: 'none', sm: 'block' } }}
            >
              Leggyakrabban keresett szervizalkatrészek azonnal készletről
            </Typography>
          </Box>

          <Button
            component={RouterLink}
            to="/products"
            variant="outlined"
            color="primary"
            size="small"
            endIcon={<ArrowForwardIcon />}
            sx={{ borderRadius: 2, fontWeight: 700 }}
          >
            Összes termék
          </Button>
        </Box>

        <ProductGrid products={featuredProducts} onAddToCart={handleAddToCart} />
      </Box>

      {/* 4. ALSÓ FIGYELEMFELHÍVÓ BANNER (Bolti átvétel + teljes kínálat CTA) */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: 3,
          bgcolor: 'common.white',
          border: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          gap: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2.5,
              bgcolor: 'rgba(255, 87, 34, 0.1)',
              color: 'secondary.main',
              display: { xs: 'none', sm: 'flex' },
            }}
          >
            <StorefrontOutlinedIcon fontSize="large" />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', mb: 0.5 }}>
              Nem találod a keresett alkatrészt?
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 560 }}>
              Nézd meg a teljes termékkínálatot, vagy keress rá a gyártói cikkszámra! Személyes
              átvétel esetén üzletünkben is szívesen segítünk a beazonosításban.
            </Typography>
          </Box>
        </Box>

        <Button
          component={RouterLink}
          to="/products"
          variant="contained"
          color="secondary"
          size="large"
          endIcon={<ArrowForwardIcon />}
          sx={{
            px: 3.5,
            py: 1.3,
            borderRadius: 2.5,
            fontWeight: 700,
            flexShrink: 0,
            width: { xs: '100%', md: 'auto' },
            boxShadow: '0 4px 14px rgba(255, 87, 34, 0.28)',
          }}
        >
          Teljes kínálat megtekintése
        </Button>
      </Paper>
    </Box>
  );
};
