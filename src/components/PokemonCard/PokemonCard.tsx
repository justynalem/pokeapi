import { Box, Chip, Typography } from '@mui/material';
import { typeColors, type PokemonType } from '../../theme/colors';

export interface PokemonCardsProps {
  imgSrc: string;
  name: string;
  id: number;
  type: PokemonType[];
}

export function PokemonCard(props: PokemonCardsProps) {
  return (
    <Box
      sx={{
        background: `linear-gradient(90deg, ${props.type
          .map((type) => typeColors[type])
          .join(', ')})`,
        borderRadius: '20px',
        width: '100%',
        '&:hover': {
          outline: 'white 2px solid',
        },
      }}
      justifyContent={'center'}
      display={'flex'}
      flexDirection={'column'}
      alignItems={'center'}
      m={2}
      p={2}
    >
      <Box
        sx={{
          width: 'auto',
          height: '120px',
        }}
      >
        <img style={{ height: '100%', width: '100%' }} src={props.imgSrc} />
      </Box>
      <Typography>{props.name}</Typography>
      <Typography>#{props.id}</Typography>
      <Box>
        {props.type.map((type) => (
          <Chip label={type} />
        ))}
      </Box>
    </Box>
  );
}
