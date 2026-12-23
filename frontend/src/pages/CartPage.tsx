// src/pages/CartPage.tsx

import { PriceTag } from '@/components/common/PriceTag';
import { useCartStore } from '@/features/cart/store/useCartStore';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BuildCircleOutlinedIcon from '@mui/icons-material/BuildCircleOutlined';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { Box, Button, Divider, IconButton, Paper, Typography } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

export const CartPage = () => {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalPriceHuf = useCartStore((state) => state.getTotalPriceHuf());
  const totalItems = useCartStore((state) => state.getTotalItems());

  // Üres kosár állapot
  if (items.length === 0) {
    return (
      <Paper
        elevation={0}
        sx={{
          textAlign: 'center',
          py: { xs: 6, md: 8 },
          px: 2,
          borderRadius: 3,
          border: '1px dashed',
          borderColor: 'divider',
          bgcolor: 'common.white',
        }}
      >
        <ShoppingBagOutlinedIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 1.5 }} />
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.75 }}>
          A kosarad jelenleg üres
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 3, maxWidth: 400, mx: 'auto' }}
        >
          Böngéssz a raktáron lévő motoralkatrészek között cikkszám vagy motortípus alapján.
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          component={RouterLink}
          to="/products"
          sx={{ px: 3, py: 1.1, borderRadius: 2, fontWeight: 700 }}
        >
          Alkatrészek böngészése
        </Button>
      </Paper>
    );
  }

  return (
    <Box>
      {/* Kompakt fejléc */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: { xs: 2.5, md: 3 },
          pl: 1.75,
          borderLeft: '4px solid',
          borderColor: 'secondary.main',
        }}
      >
        <Typography
          variant="h5"
          component="h1"
          sx={{
            fontWeight: 800,
            color: 'primary.main',
            fontSize: { xs: '1.35rem', md: '1.75rem' },
            lineHeight: 1.15,
          }}
        >
          Kosár ({totalItems} db)
        </Typography>

        <Button
          size="small"
          color="error"
          startIcon={<DeleteIcon />}
          onClick={clearCart}
          sx={{ fontWeight: 600 }}
        >
          Kosár ürítése
        </Button>
      </Box>

      {/* Fő elrendezés: Bal oldalon tételek, jobb oldalon összesítő */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '8fr 4fr' },
          gap: { xs: 2.5, md: 3.5 },
          alignItems: 'start',
        }}
      >
        {/* BAL OSZLOP: Kosár tételek */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {items.map(({ product, quantity }) => (
            <Paper
              key={product.id}
              elevation={0}
              sx={{
                p: { xs: 1.75, sm: 2.25 },
                borderRadius: 2.5,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'common.white',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'stretch', sm: 'center' },
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              {/* Termék kép + név + cikkszám */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1, minWidth: 0 }}>
                <Box
                  component={RouterLink}
                  to={`/products/${product.slug}`}
                  sx={{
                    width: 68,
                    height: 68,
                    flexShrink: 0,
                    bgcolor: 'grey.100',
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 1,
                    textDecoration: 'none',
                  }}
                >
                  {product.imageUrl ? (
                    <Box
                      component="img"
                      src={product.imageUrl}
                      alt={product.name}
                      sx={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                    />
                  ) : (
                    <BuildCircleOutlinedIcon sx={{ fontSize: 32, color: 'grey.400' }} />
                  )}
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: 'monospace',
                      fontWeight: 700,
                      color: 'text.secondary',
                      display: 'block',
                    }}
                  >
                    {product.brand} • SKU: {product.sku}
                  </Typography>
                  <Box
                    component={RouterLink}
                    to={`/products/${product.slug}`}
                    sx={{
                      textDecoration: 'none',
                      color: 'primary.main',
                      '&:hover': { color: 'secondary.main' },
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 700,
                        lineHeight: 1.3,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {product.name}
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    Egységár: {new Intl.NumberFormat('hu-HU').format(product.priceHuf)} Ft
                  </Typography>
                </Box>
              </Box>

              {/* Mennyiség léptető + Részösszeg + Törlés */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                  pt: { xs: 1.5, sm: 0 },
                  borderTop: { xs: '1px solid', sm: 'none' },
                  borderColor: 'divider',
                }}
              >
                {/* Mennyiség */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    px: 0.5,
                    height: 36,
                  }}
                >
                  <IconButton
                    size="small"
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    disabled={quantity <= 1}
                    aria-label="Csökkentés"
                  >
                    <RemoveIcon sx={{ fontSize: 16 }} />
                  </IconButton>

                  <Typography sx={{ fontWeight: 700, px: 1.25, fontSize: '0.875rem' }}>
                    {quantity}
                  </Typography>

                  <IconButton
                    size="small"
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    disabled={quantity >= product.stockQuantity}
                    aria-label="Növelés"
                  >
                    <AddIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>

                {/* Tétel összesen */}
                <Box sx={{ textAlign: 'right', minWidth: 95 }}>
                  <PriceTag
                    amountHuf={product.priceHuf * quantity}
                    variant="subtitle1"
                    sx={{ color: 'primary.main', fontWeight: 800 }}
                  />
                </Box>

                {/* Törlés */}
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => removeItem(product.id)}
                  aria-label="Tétel eltávolítása"
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Box>
            </Paper>
          ))}

          <Box>
            <Button
              component={RouterLink}
              to="/products"
              size="small"
              startIcon={<ArrowBackIcon />}
              sx={{ color: 'text.secondary', fontWeight: 600 }}
            >
              Vásárlás folytatása
            </Button>
          </Box>
        </Box>

        {/* JOBB OSZLOP: Összesítő kártya */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3 },
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'common.white',
            position: { lg: 'sticky' },
            top: { lg: 92 },
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
            Rendelés összesítése
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
            <Typography variant="body2" color="text.secondary">
              Termékek ({totalItems} db)
            </Typography>
            <PriceTag amountHuf={totalPriceHuf} variant="body2" sx={{ fontWeight: 700 }} />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Szállítási költség
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
              A pénztárban választható
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              mb: 3,
            }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Végösszeg
            </Typography>
            <PriceTag
              amountHuf={totalPriceHuf}
              variant="h5"
              sx={{ color: 'primary.main', fontWeight: 800 }}
            />
          </Box>

          <Button
            fullWidth
            variant="contained"
            color="secondary"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate('/checkout')}
            sx={{
              py: 1.3,
              borderRadius: 2.5,
              fontWeight: 700,
              fontSize: '0.95rem',
              boxShadow: '0 4px 14px rgba(255, 87, 34, 0.3)',
            }}
          >
            Tovább a pénztárhoz
          </Button>
        </Paper>
      </Box>
    </Box>
  );
};
