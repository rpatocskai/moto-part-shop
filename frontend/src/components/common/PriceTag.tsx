import { Typography, type TypographyProps } from '@mui/material';

interface PriceTagProps extends TypographyProps {
  amountHuf: number;
}

export const PriceTag = ({ amountHuf, ...props }: PriceTagProps) => {
  const formatted = new Intl.NumberFormat('hu-HU').format(amountHuf);

  return (
    <Typography component="span" fontWeight={700} {...props}>
      {formatted} Ft
    </Typography>
  );
};
