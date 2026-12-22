import { Box, Typography } from '@mui/material';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <Box
      sx={{
        mb: 4,
        pl: 2,
        borderLeft: '4px solid',
        borderColor: 'secondary.main',
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        sx={{
          fontWeight: 800,
          color: 'primary.main',
          letterSpacing: '-0.5px',
          fontSize: { xs: '1.6rem', md: '2.1rem' },
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};
