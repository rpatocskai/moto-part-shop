// src/components/common/PageHeader.tsx
import { Box, Typography } from '@mui/material';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <Box
      sx={{
        mb: { xs: 2, md: 3 },
        pl: 1.5,
        borderLeft: '3px solid',
        borderColor: 'secondary.main',
      }}
    >
      <Typography
        variant="h5"
        component="h1"
        sx={{
          fontWeight: 800,
          color: 'primary.main',
          letterSpacing: '-0.3px',
          fontSize: { xs: '1.25rem', md: '1.65rem' },
          lineHeight: 1.2,
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 0.25,
            display: { xs: 'none', sm: 'block' }, // Mobilon nem foglal felesleges helyet
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};
