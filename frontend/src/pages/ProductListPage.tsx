// src/pages/ProductListPage.tsx

import { useCartStore } from '@/features/cart/store/useCartStore';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { MOCK_PRODUCTS } from '@/features/products/types/api/mockProducts';
import { type Product } from '@/features/products/types/product.types';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import SearchIcon from '@mui/icons-material/Search';
import { Box, Chip, IconButton, InputAdornment, TextField, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const ProductListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [search, setSearch] = useState(initialSearch);
  const [onlyInStock, setOnlyInStock] = useState(false);

  const products = MOCK_PRODUCTS;

  const handleSearchChange = (value: string) => {
    setSearch(value);
    if (value.trim()) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (onlyInStock && product.stockQuantity <= 0) return false;

      if (!search.trim()) return true;
      const q = search.toLowerCase().trim();

      const matchName = product.name.toLowerCase().includes(q);
      const matchSku = product.sku.toLowerCase().includes(q);
      const matchBrand = product.brand.toLowerCase().includes(q);
      const matchOem = product.oemNumbers.some((oem) => oem.toLowerCase().includes(q));

      return matchName || matchSku || matchBrand || matchOem;
    });
  }, [products, search, onlyInStock]);

  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (product: Product) => {
    addItem(product, 1);
  };

  return (
    <Box>
      {/* 1. Karakteres fejléc a narancssárga csíkkal – egysoros, mobilon is szellős */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: { xs: 2, md: 2.5 },
          pl: 1.75,
          borderLeft: '4px solid',
          borderColor: 'secondary.main',
        }}
      >
        <Box>
          <Typography
            variant="h5"
            component="h1"
            sx={{
              fontWeight: 800,
              color: 'primary.main',
              letterSpacing: '-0.4px',
              fontSize: { xs: '1.35rem', md: '1.75rem' },
              lineHeight: 1.15,
            }}
          >
            Alkatrészek
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 0.25,
              display: { xs: 'none', sm: 'block' },
            }}
          >
            Gyári és utángyártott kopóalkatrészek cikkszám vagy név alapján
          </Typography>
        </Box>

        <Chip
          label={`${filteredProducts.length} találat`}
          size="small"
          sx={{
            fontWeight: 700,
            bgcolor: 'common.white',
            border: '1px solid',
            borderColor: 'divider',
            px: 0.5,
          }}
        />
      </Box>

      {/* 2. Modern, mobilbarát kereső és gyors-szűrő sáv */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'stretch', sm: 'center' },
          gap: 1.5,
          mb: { xs: 2.5, md: 3 },
        }}
      >
        {/* Fehér, lekerekített keresőmező törlés (X) gombbal */}
        <TextField
          fullWidth
          size="small"
          placeholder="Cikkszám (pl. HF204), gyári szám vagy név..."
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'secondary.main', fontSize: 20 }} />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    aria-label="Keresés törlése"
                    onClick={() => handleSearchChange('')}
                    edge="end"
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
          sx={{
            maxWidth: { sm: 440 },
            '& .MuiOutlinedInput-root': {
              bgcolor: 'common.white',
              borderRadius: 2.5,
              '& fieldset': {
                borderColor: 'divider',
              },
              '&:hover fieldset': {
                borderColor: 'grey.400',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'secondary.main',
              },
            },
          }}
        />

        {/* Interaktív szűrő Chip – mobilon egyetlen érintéssel kapcsolható */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip
            icon={
              onlyInStock ? (
                <CheckCircleIcon
                  sx={{
                    color: '#658f68 !important',
                    bgcolor: 'common.white',
                    borderRadius: '50%',
                    fontSize: 20,
                  }}
                />
              ) : (
                <RadioButtonUncheckedIcon
                  sx={{ color: 'text.secondary !important', fontSize: 20 }}
                />
              )
            }
            label="Csak raktáron"
            clickable
            onClick={() => setOnlyInStock((prev) => !prev)}
            sx={{
              height: 40,
              px: 1,
              borderRadius: 2.5,
              fontWeight: 600,
              fontSize: '0.85rem',
              transition: 'all 0.2s ease',
              bgcolor: onlyInStock ? 'secondary.main' : 'common.white',
              color: onlyInStock ? 'common.white' : 'text.primary',
              border: '1px solid',
              borderColor: onlyInStock ? 'secondary.main' : 'divider',
              boxShadow: onlyInStock ? '0 4px 12px rgba(255, 87, 34, 0.25)' : 'none',
              '& .MuiChip-icon': {
                color: onlyInStock ? '#2e7d32' : 'text.secondary',
              },
              '&:hover': {
                bgcolor: onlyInStock ? 'secondary.dark' : 'grey.50',
              },
            }}
          />
        </Box>
      </Box>

      {/* 3. Termékkártyák rácsa */}
      <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
    </Box>
  );
};
