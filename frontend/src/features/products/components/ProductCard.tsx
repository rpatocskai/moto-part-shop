import { PriceTag } from '@/components/common/PriceTag';
import { StockBadge } from '@/components/common/StockBadge';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import BuildCircleOutlinedIcon from '@mui/icons-material/BuildCircleOutlined';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Divider,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { type Product } from '../types/product.types';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const isOutOfStock = product.stockQuantity <= 0;

  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'common.white',
        transition: 'all 0.25s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px -8px rgba(18, 20, 23, 0.14)',
          borderColor: 'secondary.main',
        },
      }}
    >
      {/* Termékkép vagy modern helyőrző */}
      <Box
        component={RouterLink}
        to={`/products/${product.slug}`}
        sx={{
          position: 'relative',
          height: 180,
          bgcolor: 'grey.100',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textDecoration: 'none',
          overflow: 'hidden',
          p: 2,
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
            <BuildCircleOutlinedIcon sx={{ fontSize: 54, opacity: 0.6 }} />
            <Typography variant="caption" sx={{ display: 'block', fontWeight: 600 }}>
              {product.brand}
            </Typography>
          </Box>
        )}

        {/* Márka jelvény a bal felső sarokban */}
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
            fontSize: '0.7rem',
            borderRadius: 1.5,
          }}
        />
      </Box>

      {/* Kártya tartalom */}
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1, pb: 1 }}>
        {/* Cikkszám és Készlet */}
        <Box
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}
        >
          <Typography
            variant="caption"
            sx={{
              fontFamily: 'monospace',
              fontWeight: 700,
              bgcolor: 'grey.100',
              px: 1,
              py: 0.3,
              borderRadius: 1,
              color: 'text.secondary',
            }}
          >
            SKU: {product.sku}
          </Typography>
          <StockBadge stockQuantity={product.stockQuantity} />
        </Box>

        {/* Terméknév (kattintható link a részletezőre) */}
        <Typography
          component={RouterLink}
          to={`/products/${product.slug}`}
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            color: 'primary.main',
            textDecoration: 'none',
            lineHeight: 1.3,
            mt: 0.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            '&:hover': {
              color: 'secondary.main',
            },
          }}
        >
          {product.name}
        </Typography>

        {/* OEM gyári cikkszámok (ha vannak) */}
        {product.oemNumbers.length > 0 && (
          <Typography
            variant="caption"
            color="text.secondary"
            noWrap
            title={`Gyári számok: ${product.oemNumbers.join(', ')}`}
          >
            OEM: {product.oemNumbers.slice(0, 2).join(', ')}
            {product.oemNumbers.length > 2 ? '...' : ''}
          </Typography>
        )}

        {/* Ár */}
        <Box sx={{ mt: 'auto', pt: 1.5 }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            Bruttó ár
          </Typography>

          <PriceTag amountHuf={product.priceHuf} variant="h6" color="primary.main" />
        </Box>
      </CardContent>

      <Divider />

      {/* Kosárba gomb */}
      <CardActions sx={{ p: 2, pt: 1.5 }}>
        <Button
          fullWidth
          variant="contained"
          color="secondary"
          disabled={isOutOfStock}
          startIcon={<AddShoppingCartIcon />}
          onClick={() => onAddToCart?.(product)}
          sx={{
            py: 1,
            borderRadius: 2,
            fontWeight: 700,
            boxShadow: isOutOfStock ? 'none' : '0 4px 12px rgba(255, 87, 34, 0.25)',
          }}
        >
          {isOutOfStock ? 'Elfogyott' : 'Kosárba'}
        </Button>
      </CardActions>
    </Card>
  );
};
