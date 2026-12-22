import CancelIcon from '@mui/icons-material/Cancel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Chip } from '@mui/material';

interface StockBadgeProps {
  stockQuantity: number;
}

export const StockBadge = ({ stockQuantity }: StockBadgeProps) => {
  if (stockQuantity > 0) {
    return (
      <Chip
        icon={<CheckCircleIcon />}
        label={`Raktáron (${stockQuantity} db)`}
        color="success"
        size="small"
        variant="outlined"
      />
    );
  }

  return (
    <Chip
      icon={<CancelIcon />}
      label="Nincs készleten"
      color="error"
      size="small"
      variant="outlined"
    />
  );
};
