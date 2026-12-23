import { LegalDocumentLayout } from '@/components/legal/LegalDocumentLayout';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import CloudQueueOutlinedIcon from '@mui/icons-material/CloudQueueOutlined';
import { Alert, Box, Divider, Paper, Typography } from '@mui/material';

export const ImpresszumPage = () => {
  return (
    <LegalDocumentLayout title="Impresszum">
      <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
        A szögletes zárójelben ([...]) szereplő adatokat az éles indulás előtt a vállalkozás
        hivatalos cégadataival kell véglegesíteni [0.1.3].
      </Alert>

      {/* 1. Szolgáltató adatai */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
        <BusinessOutlinedIcon color="secondary" />
        <Typography variant="h6" component="h2" sx={{ m: 0 }}>
          1. A webáruház üzemeltetője (Szolgáltató)
        </Typography>
      </Box>

      <ul>
        <li>
          <strong>Cégnév / Egyéni vállalkozó neve:</strong> [Vállalkozás hivatalos neve] [0.1.3]
        </li>
        <li>
          <strong>Székhely és telephely (személyes átvétel):</strong> [Irányítószám, Város, Utca,
          házszám] [0.1.3]
        </li>
        <li>
          <strong>Adószám:</strong> [12345678-2-42] [0.1.3]
        </li>
        <li>
          <strong>Cégjegyzékszám / Nyilvántartási szám:</strong> [Nyilvántartási szám] [0.1.3]
        </li>
        <li>
          <strong>Nyilvántartásba vevő hatóság:</strong> [Illetékes Cégbíróság / Nemzeti Adó- és
          Vámhivatal]
        </li>
        <li>
          <strong>Tevékenységi kör (TEÁOR):</strong> 4791 – Csomagküldő, internetes kiskereskedelem
          [0.1.3]
        </li>
        <li>
          <strong>E-mail cím:</strong> [info@domain.hu] [0.1.3]
        </li>
        <li>
          <strong>Telefonszám:</strong> [+36 XX XXX XXXX] [0.1.3]
        </li>
        <li>
          <strong>Ügyfélszolgálat és bolti átvétel nyitvatartása:</strong> [H–P: 08:00–17:00, Szo:
          08:00–12:00]
        </li>
      </ul>

      <Divider sx={{ my: 3 }} />

      {/* 2. Tárhelyszolgáltatók adatai (kézikönyv 1. fejezet 2. lépés szerint) */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <CloudQueueOutlinedIcon color="secondary" />
        <Typography variant="h6" component="h2" sx={{ m: 0 }}>
          2. Tárhely- és infrastruktúra szolgáltatók adatai
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 2,
        }}
      >
        {/* Frontend tárhely: Vercel Inc. */}
        <Paper
          elevation={0}
          sx={{
            p: 2.25,
            borderRadius: 2,
            bgcolor: '#f8f9fa',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'primary.main', mb: 1 }}>
            Frontend tárhelyszolgáltató
          </Typography>
          <Typography variant="body2" sx={{ mb: 0.5 }}>
            <strong>Név:</strong> Vercel Inc. [0.1.3]
          </Typography>
          <Typography variant="body2" sx={{ mb: 0.5 }}>
            <strong>Székhely:</strong> 440 N Barranca Ave #4133, Covina, CA 91723, USA
          </Typography>
          <Typography variant="body2" sx={{ m: 0 }}>
            <strong>Kapcsolat / Weboldal:</strong> privacy@vercel.com | vercel.com
          </Typography>
        </Paper>

        {/* Backend tárhely: Koyeb SAS */}
        <Paper
          elevation={0}
          sx={{
            p: 2.25,
            borderRadius: 2,
            bgcolor: '#f8f9fa',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'primary.main', mb: 1 }}>
            Backend szerver szolgáltató
          </Typography>
          <Typography variant="body2" sx={{ mb: 0.5 }}>
            <strong>Név:</strong> Koyeb SAS [0.1.3]
          </Typography>
          <Typography variant="body2" sx={{ mb: 0.5 }}>
            <strong>Székhely:</strong> 45 rue de la Chaussée d’Antin, 75009 Párizs, Franciaország
          </Typography>
          <Typography variant="body2" sx={{ m: 0 }}>
            <strong>Kapcsolat / Weboldal:</strong> contact@koyeb.com | koyeb.com
          </Typography>
        </Paper>
      </Box>
    </LegalDocumentLayout>
  );
};
