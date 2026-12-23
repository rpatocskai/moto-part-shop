import { PriceTag } from '@/components/common/PriceTag';
import { useCartStore } from '@/features/cart/store/useCartStore';
import {
  SHIPPING_OPTIONS,
  type PaymentMethod,
  type ShippingMethod,
} from '@/features/checkout/types/checkout.types';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';
import PersonIcon from '@mui/icons-material/Person';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  Link,
  Paper,
  Radio,
  RadioGroup,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import { useState, type FormEvent } from 'react';
import { Navigate, Link as RouterLink, useNavigate } from 'react-router-dom';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const itemsTotalHuf = useCartStore((state) => state.getTotalPriceHuf());
  const clearCart = useCartStore((state) => state.clearCart);

  // Vevői adatok
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNote, setCustomerNote] = useState('');

  // Szállítási mód és cím
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('GLS');
  const [shipZip, setShipZip] = useState('');
  const [shipCity, setShipCity] = useState('');
  const [shipStreet, setShipStreet] = useState('');
  const [pointId, setPointId] = useState('');

  // Számlázási adatok
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [billName, setBillName] = useState('');
  const [billZip, setBillZip] = useState('');
  const [billCity, setBillCity] = useState('');
  const [billStreet, setBillStreet] = useState('');
  const [isCompany, setIsCompany] = useState(false);
  const [taxNumber, setTaxNumber] = useState('');

  // Fizetési mód
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');

  // Kötelező jogi nyilatkozatok (fogyasztóvédelmi előírás)
  const [acceptedAszf, setAcceptedAszf] = useState(false);
  const [acceptedGdpr, setAcceptedGdpr] = useState(false);

  // Állapotok
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccessNumber, setOrderSuccessNumber] = useState<string | null>(null);

  // Ha üres a kosár és még nem adtunk le rendelést, irányítsuk vissza a kosárba
  if (items.length === 0 && !orderSuccessNumber) {
    return <Navigate to="/cart" replace />;
  }

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingMethod) || SHIPPING_OPTIONS[0];
  const shippingCostHuf = selectedShipping.costHuf;
  const grandTotalHuf = itemsTotalHuf + shippingCostHuf;

  // Szállítási mód váltásakor automatikusan igazítjuk az alapértelmezett fizetési módot
  const handleShippingChange = (method: ShippingMethod) => {
    setShippingMethod(method);
    if (method === 'STORE_PICKUP') {
      setPaymentMethod('STORE_PICKUP');
      setSameAsShipping(false);
    } else if (paymentMethod === 'STORE_PICKUP') {
      setPaymentMethod('COD');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!acceptedAszf || !acceptedGdpr) {
      setErrorMsg(
        'A megrendelés elküldéséhez el kell fogadnod az ÁSZF-et és az Adatkezelési tájékoztatót.',
      );
      return;
    }

    if (isCompany && !taxNumber.trim()) {
      setErrorMsg('Céges számla igénylése esetén az adószám megadása kötelező.');
      return;
    }

    // Pontosan a Prisma Order modellnek megfelelő payload összeállítása
    const orderPayload = {
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      shippingMethod,
      shippingCostHuf,
      shippingAddress: selectedShipping.requiresAddress
        ? { zip: shipZip.trim(), city: shipCity.trim(), street: shipStreet.trim() }
        : selectedShipping.requiresPointId
          ? { pointId: pointId.trim() }
          : { pickup: true },
      billingAddress:
        sameAsShipping && selectedShipping.requiresAddress
          ? {
              name: (billName || customerName).trim(),
              zip: shipZip.trim(),
              city: shipCity.trim(),
              street: shipStreet.trim(),
              taxNumber: isCompany ? taxNumber.trim() : undefined,
            }
          : {
              name: (billName || customerName).trim(),
              zip: billZip.trim(),
              city: billCity.trim(),
              street: billStreet.trim(),
              taxNumber: isCompany ? taxNumber.trim() : undefined,
            },
      paymentMethod,
      customerNote: customerNote.trim() || undefined,
      items: items.map((i) => ({
        productId: i.product.id,
        quantity: i.quantity,
      })),
    };

    setIsSubmitting(true);

    try {
      // KÉSŐBB IDE JÖN A VALÓDI BACKEND HÍVÁS:
      // const { data } = await api.post('/orders', orderPayload);
      console.log('Beküldött rendelés payload:', orderPayload);

      // Szimulált sikeres rendelésrögzítés
      await new Promise((resolve) => setTimeout(resolve, 600));
      const mockOrderNum = `MP-${Math.floor(10000 + Math.random() * 90000)}`;
      clearCart();
      setOrderSuccessNumber(mockOrderNum);
      window.scrollTo(0, 0);
    } catch {
      setErrorMsg(
        'Hiba történt a rendelés rögzítésekor. Kérjük, ellenőrizd az adatokat és próbáld újra.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // SIKERES RENDELÉS VISSZAIGAZOLÓ KÉPERNYŐ
  if (orderSuccessNumber) {
    return (
      <Paper
        elevation={0}
        sx={{
          maxWidth: 560,
          mx: 'auto',
          my: 4,
          p: { xs: 3, sm: 5 },
          textAlign: 'center',
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'common.white',
        }}
      >
        <CheckCircleIcon sx={{ fontSize: 68, color: 'success.main', mb: 1.5 }} />
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
          Köszönjük a rendelésed!
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Rendelésedet sikeresen rögzítettük, hamarosan megkezdjük a feldolgozását.
        </Typography>
        <Chip
          label={`Rendelés azonosító: ${orderSuccessNumber}`}
          sx={{ fontWeight: 700, fontFamily: 'monospace', mb: 3, px: 1 }}
        />
        <Box>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => navigate('/products')}
            sx={{ px: 3.5, py: 1.2, borderRadius: 2, fontWeight: 700 }}
          >
            Vissza a webshopba
          </Button>
        </Box>
      </Paper>
    );
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {/* Vissza a kosárhoz + Fejléc */}
      <Button
        component={RouterLink}
        to="/cart"
        size="small"
        startIcon={<ArrowBackIcon />}
        sx={{
          mb: 1.5,
          color: 'text.secondary',
          fontWeight: 600,
          px: 0.5,
          '&:hover': { color: 'secondary.main', bgcolor: 'transparent' },
        }}
      >
        Vissza a kosárhoz
      </Button>

      <Box
        sx={{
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
          }}
        >
          Pénztár
        </Typography>
      </Box>

      {errorMsg && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {errorMsg}
        </Alert>
      )}

      {/* Kétoszlopos elrendezés: Balra az űrlapok, jobbra a ragadós összesítő */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '7fr 5fr' },
          gap: { xs: 2.5, md: 3.5 },
          alignItems: 'start',
        }}
      >
        {/* BAL OSZLOP: Lépések */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {/* 1. KAPCSOLATTARTÁSI ADATOK */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <PersonIcon color="secondary" />
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                1. Kapcsolattartási adatok
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                required
                fullWidth
                size="small"
                label="Teljes név"
                placeholder="Pl. Kovács János"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: 2,
                }}
              >
                <TextField
                  required
                  fullWidth
                  size="small"
                  type="email"
                  label="E-mail cím"
                  placeholder="pelda@email.hu"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                />
                <TextField
                  required
                  fullWidth
                  size="small"
                  label="Telefonszám (futárnak)"
                  placeholder="+36 30 123 4567"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                />
              </Box>
            </Box>
          </Paper>

          {/* 2. SZÁLLÍTÁSI MÓD (Kötelező MPL + GLS, Foxpost, Bolti átvétel) */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <LocalShippingOutlinedIcon color="secondary" />
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                2. Átvétel és szállítási mód
              </Typography>
            </Box>

            <RadioGroup
              value={shippingMethod}
              onChange={(e) => handleShippingChange(e.target.value as ShippingMethod)}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                {SHIPPING_OPTIONS.map((option) => {
                  const isSelected = shippingMethod === option.id;
                  return (
                    <Box
                      key={option.id}
                      onClick={() => handleShippingChange(option.id)}
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: isSelected ? 'secondary.main' : 'divider',
                        bgcolor: isSelected ? 'rgba(255, 87, 34, 0.04)' : 'common.white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1.5,
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Radio
                          checked={isSelected}
                          value={option.id}
                          color="secondary"
                          size="small"
                        />
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            {option.label}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {option.description}
                          </Typography>
                        </Box>
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 800,
                          color: option.costHuf === 0 ? 'success.main' : 'primary.main',
                          flexShrink: 0,
                        }}
                      >
                        {option.costHuf === 0
                          ? 'Ingyenes'
                          : `${new Intl.NumberFormat('hu-HU').format(option.costHuf)} Ft`}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </RadioGroup>

            {/* Feltételes mezők a választott szállítási módhoz */}
            {selectedShipping.requiresAddress && (
              <Box sx={{ mt: 2.5, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 1.5 }}>
                  Szállítási cím megadása
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '1fr 2fr' },
                      gap: 2,
                    }}
                  >
                    <TextField
                      required
                      size="small"
                      label="Irányítószám"
                      placeholder="6500"
                      value={shipZip}
                      onChange={(e) => setShipZip(e.target.value)}
                    />
                    <TextField
                      required
                      size="small"
                      label="Település"
                      placeholder="Baja"
                      value={shipCity}
                      onChange={(e) => setShipCity(e.target.value)}
                    />
                  </Box>
                  <TextField
                    required
                    fullWidth
                    size="small"
                    label="Utca, házszám, emelet/ajtó"
                    placeholder="Petőfi Sándor utca 12."
                    value={shipStreet}
                    onChange={(e) => setShipStreet(e.target.value)}
                  />
                </Box>
              </Box>
            )}

            {selectedShipping.requiresPointId && (
              <Box sx={{ mt: 2.5, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                <TextField
                  required
                  fullWidth
                  size="small"
                  label="Foxpost automata neve vagy címe"
                  placeholder="Pl. Baja Tesco Foxpost automata"
                  value={pointId}
                  onChange={(e) => setPointId(e.target.value)}
                />
              </Box>
            )}
          </Paper>

          {/* 3. SZÁMLÁZÁSI ADATOK (Számlázz.hu előkészítés) */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 1,
                mb: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <ReceiptLongOutlinedIcon color="secondary" />
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  3. Számlázási adatok
                </Typography>
              </Box>

              {selectedShipping.requiresAddress && (
                <FormControlLabel
                  control={
                    <Switch
                      size="small"
                      color="secondary"
                      checked={sameAsShipping}
                      onChange={(e) => setSameAsShipping(e.target.checked)}
                    />
                  }
                  label={
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      Megegyezik a szállítási címmel
                    </Typography>
                  }
                />
              )}
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    color="secondary"
                    checked={isCompany}
                    onChange={(e) => setIsCompany(e.target.checked)}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Céges számlát kérek (adószámmal)
                  </Typography>
                }
              />

              {isCompany && (
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                    gap: 2,
                  }}
                >
                  <TextField
                    required
                    size="small"
                    label="Cégnév"
                    value={billName}
                    onChange={(e) => setBillName(e.target.value)}
                  />
                  <TextField
                    required
                    size="small"
                    label="Adószám"
                    placeholder="12345678-2-42"
                    value={taxNumber}
                    onChange={(e) => setTaxNumber(e.target.value)}
                  />
                </Box>
              )}

              {(!sameAsShipping || !selectedShipping.requiresAddress) && (
                <>
                  {!isCompany && (
                    <TextField
                      fullWidth
                      size="small"
                      label="Számlázási név (ha eltér a megrendelőétől)"
                      placeholder={customerName || 'Teljes név'}
                      value={billName}
                      onChange={(e) => setBillName(e.target.value)}
                    />
                  )}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '1fr 2fr' },
                      gap: 2,
                    }}
                  >
                    <TextField
                      required
                      size="small"
                      label="Irányítószám"
                      value={billZip}
                      onChange={(e) => setBillZip(e.target.value)}
                    />
                    <TextField
                      required
                      size="small"
                      label="Település"
                      value={billCity}
                      onChange={(e) => setBillCity(e.target.value)}
                    />
                  </Box>
                  <TextField
                    required
                    fullWidth
                    size="small"
                    label="Utca, házszám"
                    value={billStreet}
                    onChange={(e) => setBillStreet(e.target.value)}
                  />
                </>
              )}
            </Box>
          </Paper>

          {/* 4. FIZETÉSI MÓD */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <PaymentOutlinedIcon color="secondary" />
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                4. Fizetési mód
              </Typography>
            </Box>

            <RadioGroup
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                {shippingMethod === 'STORE_PICKUP' ? (
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'secondary.main',
                      bgcolor: 'rgba(255, 87, 34, 0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <Radio checked value="STORE_PICKUP" color="secondary" size="small" />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        Bolti fizetés személyes átvételkor
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Készpénzzel vagy bankkártyával az üzletben
                      </Typography>
                    </Box>
                  </Box>
                ) : (
                  <Box
                    onClick={() => setPaymentMethod('COD')}
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: paymentMethod === 'COD' ? 'secondary.main' : 'divider',
                      bgcolor: paymentMethod === 'COD' ? 'rgba(255, 87, 34, 0.04)' : 'common.white',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      cursor: 'pointer',
                    }}
                  >
                    <Radio
                      checked={paymentMethod === 'COD'}
                      value="COD"
                      color="secondary"
                      size="small"
                    />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        Utánvét (fizetés átvételkor)
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Készpénzzel vagy bankkártyával a futárnál / automatánál
                      </Typography>
                    </Box>
                  </Box>
                )}

                {/* Előkészített online bankkártyás fizetés – a kézikönyv szerint "Hamarosan" jelzéssel */}
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'grey.50',
                    opacity: 0.7,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Radio disabled value="CARD_ONLINE" size="small" />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        Online bankkártyás fizetés
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Gyors és biztonságos kártyás fizetés
                      </Typography>
                    </Box>
                  </Box>
                  <Chip
                    label="Hamarosan"
                    size="small"
                    sx={{ fontWeight: 700, fontSize: '0.7rem' }}
                  />
                </Box>
              </Box>
            </RadioGroup>

            <TextField
              fullWidth
              multiline
              rows={2}
              size="small"
              label="Megjegyzés a rendeléshez (opcionális)"
              placeholder="Pl. kapucsengő, motor pontos típusa ellenőrzéshez..."
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              sx={{ mt: 2.5 }}
            />
          </Paper>
        </Box>

        {/* JOBB OSZLOP: Rendelés összesítő és kötelező fogyasztóvédelmi elfogadás */}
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
            Rendelés áttekintése
          </Typography>

          {/* Tételek listája */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, mb: 2 }}>
            {items.map(({ product, quantity }) => (
              <Box
                key={product.id}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 1,
                }}
              >
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {quantity}×
                  </Box>{' '}
                  {product.name}
                </Typography>
                <PriceTag
                  amountHuf={product.priceHuf * quantity}
                  variant="body2"
                  sx={{ fontWeight: 700, flexShrink: 0 }}
                />
              </Box>
            ))}
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Részösszegek */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Termékek összesen
            </Typography>
            <PriceTag amountHuf={itemsTotalHuf} variant="body2" sx={{ fontWeight: 700 }} />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Szállítás ({selectedShipping.label})
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {shippingCostHuf === 0
                ? '0 Ft'
                : `${new Intl.NumberFormat('hu-HU').format(shippingCostHuf)} Ft`}
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Végösszeg */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              mb: 2.5,
            }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              Fizetendő végösszeg
            </Typography>
            <PriceTag
              amountHuf={grandTotalHuf}
              variant="h5"
              sx={{ color: 'primary.main', fontWeight: 800 }}
            />
          </Box>

          {/* KÖTELEZŐ FOGYASZTÓVÉDELMI CHECKBOXOK */}
          <Box
            sx={{
              p: 1.5,
              mb: 2.5,
              borderRadius: 2,
              bgcolor: 'grey.50',
              border: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              flexDirection: 'column',
              gap: 0.5,
            }}
          >
            <FormControlLabel
              sx={{ alignItems: 'flex-start', mr: 0 }}
              control={
                <Checkbox
                  required
                  size="small"
                  color="secondary"
                  checked={acceptedAszf}
                  onChange={(e) => setAcceptedAszf(e.target.checked)}
                  sx={{ pt: 0.25 }}
                />
              }
              label={
                <Typography variant="caption" sx={{ lineHeight: 1.4, display: 'block' }}>
                  Elolvastam és elfogadom az{' '}
                  <Link
                    component={RouterLink}
                    to="/aszf"
                    target="_blank"
                    color="secondary"
                    sx={{ fontWeight: 700 }}
                  >
                    Általános Szerződési Feltételeket (ÁSZF)
                  </Link>
                  . *
                </Typography>
              }
            />

            <FormControlLabel
              sx={{ alignItems: 'flex-start', mr: 0 }}
              control={
                <Checkbox
                  required
                  size="small"
                  color="secondary"
                  checked={acceptedGdpr}
                  onChange={(e) => setAcceptedGdpr(e.target.checked)}
                  sx={{ pt: 0.25 }}
                />
              }
              label={
                <Typography variant="caption" sx={{ lineHeight: 1.4, display: 'block' }}>
                  Megismertem és elfogadom az{' '}
                  <Link
                    component={RouterLink}
                    to="/adatvedelem"
                    target="_blank"
                    color="secondary"
                    sx={{ fontWeight: 700 }}
                  >
                    Adatkezelési tájékoztatót
                  </Link>
                  . *
                </Typography>
              }
            />
          </Box>

          {/* KÖTELEZŐ GOMBFELIRAT MAGYAR JOGSZABÁLY SZERINT */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="secondary"
            size="large"
            disabled={isSubmitting || !acceptedAszf || !acceptedGdpr}
            startIcon={<LockOutlinedIcon />}
            sx={{
              py: 1.4,
              borderRadius: 2.5,
              fontWeight: 800,
              fontSize: '0.92rem',
              boxShadow: '0 4px 14px rgba(255, 87, 34, 0.3)',
            }}
          >
            {isSubmitting ? 'Rendelés rögzítése...' : 'Megrendelés fizetési kötelezettséggel'}
          </Button>
        </Paper>
      </Box>
    </Box>
  );
};
