// src/pages/ProductDetailPage.tsx
import { PriceTag } from '@/components/common/PriceTag';
import { StockBadge } from '@/components/common/StockBadge';
import { useCartStore } from '@/features/cart/store/useCartStore';
import { MOCK_PRODUCTS } from '@/features/products/types/api/mockProducts';
import AddIcon from '@mui/icons-material/Add';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BuildCircleOutlinedIcon from '@mui/icons-material/BuildCircleOutlined';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import RemoveIcon from '@mui/icons-material/Remove';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import TwoWheelerIcon from '@mui/icons-material/TwoWheeler';
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  Paper,
  Snackbar,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';

export const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [quantity, setQuantity] = useState(1);
  const [copiedSku, setCopiedSku] = useState(false);

  const addItem = useCartStore((state) => state.addItem);
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
          A keresett alkatrész nem található
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Lehet, hogy a termék már nem elérhető, vagy hibás a hivatkozás.
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          component={RouterLink}
          to="/products"
          startIcon={<ArrowBackIcon />}
        >
          Vissza az alkatrészekhez
        </Button>
      </Box>
    );
  }

  const isOutOfStock = product.stockQuantity <= 0;

  const handleDecrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  const handleIncrease = () =>
    setQuantity((prev) => (prev < product.stockQuantity ? prev + 1 : prev));

  const handleCopySku = () => {
    navigator.clipboard.writeText(product.sku);
    setCopiedSku(true);
  };

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, quantity);
  };

  return (
    <Box>
      {/* Kompakt vissza gomb */}
      <Button
        component={RouterLink}
        to="/products"
        size="small"
        startIcon={<ArrowBackIcon />}
        sx={{
          mb: 2,
          color: 'text.secondary',
          fontWeight: 600,
          px: 0.5,
          '&:hover': { color: 'secondary.main', bgcolor: 'transparent' },
        }}
      >
        Vissza az alkatrészekhez
      </Button>

      {/* Fő termék kártya */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3, md: 4 },
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'common.white',
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
            gap: { xs: 2.5, md: 4.5 },
            alignItems: 'start',
          }}
        >
          {/* 1. BAL OSZLOP: Termékkép keret */}
          <Box
            sx={{
              position: 'relative',
              height: { xs: 210, sm: 290, md: 360 },
              bgcolor: '#f8f9fa',
              borderRadius: 2.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 3,
              border: '1px solid',
              borderColor: 'grey.200',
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
              <Box sx={{ textAlign: 'center', color: 'grey.400' }}>
                <BuildCircleOutlinedIcon sx={{ fontSize: { xs: 64, md: 84 }, opacity: 0.5 }} />
                <Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5 }}>
                  {product.brand}
                </Typography>
              </Box>
            )}

            <Chip
              label={product.brand}
              size="small"
              sx={{
                position: 'absolute',
                top: 12,
                left: 12,
                bgcolor: '#121417',
                color: 'common.white',
                fontWeight: 700,
                borderRadius: 1.5,
              }}
            />
          </Box>

          {/* 2. JOBB OSZLOP: Termékinformációk + Dedikált Vásárlói Doboz (Buy Box) */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Kategória + Cikkszám egy sorban */}
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
              }}
            >
              {product.category && (
                <Typography
                  variant="caption"
                  sx={{
                    color: 'secondary.main',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                  }}
                >
                  {product.category.name}
                </Typography>
              )}

              <Chip
                label={`SKU: ${product.sku}`}
                size="small"
                onClick={handleCopySku}
                onDelete={handleCopySku}
                deleteIcon={<ContentCopyIcon sx={{ fontSize: '13px !important' }} />}
                sx={{
                  fontFamily: 'monospace',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  bgcolor: 'grey.100',
                  borderRadius: 1.5,
                }}
              />
            </Box>

            {/* Terméknév */}
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 800,
                color: 'primary.main',
                fontSize: { xs: '1.35rem', sm: '1.75rem' },
                lineHeight: 1.25,
                letterSpacing: '-0.3px',
              }}
            >
              {product.name}
            </Typography>

            {/* Rövid leírás */}
            {product.description && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ lineHeight: 1.6, fontSize: { xs: '0.875rem', sm: '0.95rem' } }}
              >
                {product.description}
              </Typography>
            )}

            {/* Gyári referencia számok (OEM) */}
            {product.oemNumbers.length > 0 && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 0.75 }}>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                  OEM számok:
                </Typography>
                {product.oemNumbers.map((oem) => (
                  <Chip
                    key={oem}
                    label={oem}
                    size="small"
                    variant="outlined"
                    sx={{
                      height: 22,
                      fontFamily: 'monospace',
                      fontSize: '0.72rem',
                      bgcolor: 'grey.50',
                    }}
                  />
                ))}
              </Box>
            )}

            {/* DEDIKÁLT BUY BOX (Ár + Készlet + Mennyiség + Kosárba gomb egy egységben) */}
            <Box
              sx={{
                mt: 0.5,
                p: { xs: 2, sm: 2.5 },
                borderRadius: 2.5,
                bgcolor: '#f8f9fa',
                border: '1px solid',
                borderColor: 'grey.200',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              {/* Felső sor: Ár balra, Készletjelző jobbra */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 1.5,
                }}
              >
                <PriceTag
                  amountHuf={product.priceHuf}
                  variant="h4"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 800,
                    fontSize: { xs: '1.6rem', sm: '1.9rem' },
                  }}
                />
                <StockBadge stockQuantity={product.stockQuantity} />
              </Box>

              {/* Alsó sor: Mennyiség léptető + Kosárba gomb */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: 'stretch',
                  gap: 1.5,
                }}
              >
                {!isOutOfStock && (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      bgcolor: 'common.white',
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 2,
                      px: 1,
                      height: 46,
                      minWidth: { sm: 130 },
                    }}
                  >
                    <IconButton
                      size="small"
                      onClick={handleDecrease}
                      disabled={quantity <= 1}
                      aria-label="Mennyiség csökkentése"
                    >
                      <RemoveIcon fontSize="small" />
                    </IconButton>

                    <Typography sx={{ fontWeight: 700, px: 1.5, fontSize: '0.95rem' }}>
                      {quantity} db
                    </Typography>

                    <IconButton
                      size="small"
                      onClick={handleIncrease}
                      disabled={quantity >= product.stockQuantity}
                      aria-label="Mennyiség növelése"
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Box>
                )}

                <Button
                  fullWidth
                  variant="contained"
                  color="secondary"
                  disabled={isOutOfStock}
                  startIcon={<AddShoppingCartIcon />}
                  onClick={handleAddToCart}
                  sx={{
                    height: 46,
                    borderRadius: 2,
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    boxShadow: isOutOfStock ? 'none' : '0 4px 12px rgba(255, 87, 34, 0.28)',
                  }}
                >
                  {isOutOfStock ? 'Jelenleg nincs raktáron' : 'Kosárba teszem'}
                </Button>
              </Box>
            </Box>

            {/* Kompakt szállítási sáv (mobilon egymás alatt, gépen egymás mellett) */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 1.5,
                pt: 0.5,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocalShippingOutlinedIcon fontSize="small" color="secondary" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  MPL, GLS és Foxpost szállítás
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <StorefrontOutlinedIcon fontSize="small" color="secondary" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  Ingyenes bolti átvétel (0 Ft)
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Alsó szekció: Kompatibilis motorok */}
        <Divider sx={{ my: { xs: 3, md: 4 } }} />
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <TwoWheelerIcon color="secondary" />
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              Kompatibilis motortípusok
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            A kompatibilitási lista a backend bekötése után automatikusan jelenik meg itt.
          </Typography>
        </Box>
      </Paper>

      <Snackbar
        open={copiedSku}
        autoHideDuration={2000}
        onClose={() => setCopiedSku(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" sx={{ width: '100%' }}>
          Cikkszám ({product.sku}) a vágólapra másolva!
        </Alert>
      </Snackbar>
    </Box>
  );
};
