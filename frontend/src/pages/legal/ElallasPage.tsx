import { LegalDocumentLayout } from '@/components/legal/LegalDocumentLayout';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import { Alert, Box, Button, Paper, Snackbar, Typography } from '@mui/material';
import { useState } from 'react';

const WITHDRAWAL_TEMPLATE_TEXT = `ELÁLLÁSI / FELMONDÁSI NYILATKOZAT MINTA
(csak a szerződéstől való elállási/felmondási szándék esetén töltse ki és juttassa vissza)

Címzett: [Vállalkozás hivatalos neve]
Székhely / visszaküldési cím: [Irányítószám, Város, Utca, házszám]
E-mail cím: [info@domain.hu]

Alulírott/ak kijelentem/kijelentjük, hogy gyakorlom/gyakoroljuk elállási/felmondási jogomat/jogunkat az alábbi termék/ek adásvételére irányuló szerződés tekintetében:

- Megrendelt termék(ek) megnevezése és cikkszáma: ......................................................
- Rendelési azonosító: ......................................................
- Szerződéskötés időpontja / átvétel időpontja: ......................................................
- A fogyasztó(k) neve: ......................................................
- A fogyasztó(k) címe: ......................................................
- Bankszámlaszám (visszatérítéshez, utánvétes fizetés esetén): ......................................................

A fogyasztó(k) aláírása (kizárólag papíron tett nyilatkozat esetén):

......................................................
Kelt: ......................................................`;

export const ElallasPage = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(WITHDRAWAL_TEMPLATE_TEXT);
    setCopied(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <LegalDocumentLayout title="14 napos elállási nyilatkozat minta">
      <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
        A 45/2014. (II. 26.) Korm. rendelet 2. melléklete szerinti hivatalos elállási nyilatkozat
        minta. A szögletes zárójelben ([...]) szereplő cégadatokat az éles indulás előtt
        véglegesíteni kell.
      </Alert>

      <h2>Tudnivalók az elállási jog gyakorlásához</h2>
      <p>
        Fogyasztóként Ön jogosult a termék kézhezvételétől számított{' '}
        <strong>14 naptári napon belül</strong> indokolás nélkül elállni a vásárlástól. Az elállási
        határidő betartásához elegendő, ha a nyilatkozatot a 14. nap lejárta előtt elküldi részünkre
        e-mailben vagy postai úton.
      </p>
      <ul>
        <li>
          <strong>Visszaküldés határideje:</strong> A terméket az elállás közlésétől számított 14
          napon belül kell visszaküldeni vagy személyesen átadni üzletünkben.
        </li>
        <li>
          <strong>Állapot:</strong> Kérjük, hogy az alkatrészt sértetlen, tiszta, beépítésmentes
          állapotban, lehetőség szerint eredeti csomagolásában küldje vissza.
        </li>
        <li>
          <strong>Költségek:</strong> A termék visszaküldésének közvetlen költsége a Vásárlót
          terheli (utánvétes csomagot nem áll módunkban átvenni).
        </li>
      </ul>

      {/* Műveleti gombok: Másolás és Nyomtatás/PDF */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.5,
          mt: 3,
          mb: 2,
        }}
      >
        <Button
          variant="contained"
          color="secondary"
          size="small"
          startIcon={<ContentCopyIcon />}
          onClick={handleCopy}
          sx={{ borderRadius: 2, fontWeight: 700 }}
        >
          Nyilatkozat szövegének másolása
        </Button>

        <Button
          variant="outlined"
          color="primary"
          size="small"
          startIcon={<PrintOutlinedIcon />}
          onClick={handlePrint}
          sx={{ borderRadius: 2, fontWeight: 700 }}
        >
          Nyomtatás / Mentés PDF-ként
        </Button>
      </Box>

      {/* Kitölthető / másolható minta doboz */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3 },
          bgcolor: '#f8f9fa',
          border: '1px dashed',
          borderColor: 'grey.400',
          borderRadius: 2.5,
        }}
      >
        <Typography
          component="pre"
          sx={{
            fontFamily: 'inherit',
            whiteSpace: 'pre-wrap',
            fontSize: { xs: '0.82rem', sm: '0.9rem' },
            lineHeight: 1.65,
            color: 'text.primary',
            m: 0,
          }}
        >
          {WITHDRAWAL_TEMPLATE_TEXT}
        </Typography>
      </Paper>

      <Snackbar
        open={copied}
        autoHideDuration={2500}
        onClose={() => setCopied(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" sx={{ width: '100%' }}>
          Az elállási nyilatkozat minta a vágólapra másolva!
        </Alert>
      </Snackbar>
    </LegalDocumentLayout>
  );
};
