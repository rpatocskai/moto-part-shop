import GavelOutlinedIcon from '@mui/icons-material/GavelOutlined';
import { Box, Chip, Paper, Typography } from '@mui/material';

interface LegalDocumentLayoutProps {
  title: string;
  effectiveDate?: string;
  children: React.ReactNode;
}

export const LegalDocumentLayout = ({
  title,
  effectiveDate = '2026. január 1.',
  children,
}: LegalDocumentLayoutProps) => {
  return (
    <Box sx={{ maxWidth: 880, mx: 'auto' }}>
      {/* Fejléc narancssárga kiemeléssel */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          gap: 1.5,
          mb: 3,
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
            fontSize: { xs: '1.3rem', sm: '1.7rem' },
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>

        <Chip
          icon={<GavelOutlinedIcon sx={{ fontSize: 16 }} />}
          label={`Hatályos: ${effectiveDate}`}
          size="small"
          sx={{
            bgcolor: 'common.white',
            border: '1px solid',
            borderColor: 'divider',
            fontWeight: 600,
            fontSize: '0.75rem',
          }}
        />
      </Box>

      {/* Dokumentum törzs */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 4 },
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'common.white',
          '& h2': {
            fontSize: { xs: '1.05rem', sm: '1.2rem' },
            fontWeight: 800,
            color: 'primary.main',
            mt: 3.5,
            mb: 1.25,
          },
          '& h2:first-of-type': {
            mt: 0,
          },
          '& p': {
            fontSize: { xs: '0.875rem', sm: '0.95rem' },
            lineHeight: 1.7,
            color: 'text.secondary',
            mb: 1.5,
          },
          '& ul': {
            pl: 2.5,
            mb: 1.5,
            color: 'text.secondary',
            fontSize: { xs: '0.875rem', sm: '0.95rem' },
            lineHeight: 1.7,
          },
          '& li': {
            mb: 0.5,
          },
        }}
      >
        {children}
      </Paper>
    </Box>
  );
};
