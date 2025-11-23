import { Chip as MuiChip, type ChipProps } from '@mui/material';
import { typeColors, uiColors } from '../../theme/colors';

export function Chip(
  props: Omit<ChipProps, 'label'> & {
    label: keyof typeof typeColors;
    selected?: boolean;
  }
) {
  return (
    <MuiChip
      sx={{
        background: typeColors[props.label],
        color: '#fff',
        textTransform: 'capitalize',
        fontWeight: 'bold',
        outline: props.selected ? '#fff 2px solid' : undefined,
        border: props.selected
          ? `${uiColors.backgroundColor} 2px solid`
          : undefined,
      }}
      variant="outlined"
      {...props}
    />
  );
}
