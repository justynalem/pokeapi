import { Box, Button, Container, Grid } from '@mui/material';
import { GradientHeader } from '../../components/GradientHeader/GradientHeader';
import { SearchInput } from '../../components/SearchInput/SearchInput';
import { typeColors, type PokemonType } from '../../theme/colors';
import { Chip } from '../../components/Chip/Chip';
import { usePokemons } from '../../hooks/usePokemons';
import { PokemonCard } from '../../components/PokemonCard/PokemonCard';

export function Dashboard() {
  const {
    pokemons,
    fetchNextPage,
    selectType,
    selectedTypes,
    search,
    setSearch,
  } = usePokemons();

  console.log(pokemons);
  return (
    <Container>
      <Grid container>
        <Grid
          size={12}
          container
          justifyContent={'center'}
          alignItems={'center'}
          sx={{ width: '100%' }}
        >
          <Box
            component="img"
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
            sx={{
              width: 'auto',
              height: '3.5rem',
            }}
            mr={1}
          />
          <GradientHeader variant="h2">Pokemon Explorer</GradientHeader>
        </Grid>
        <Grid
          size={12}
          container
          justifyContent={'center'}
          alignItems={'center'}
          mt={4}
        >
          <SearchInput
            placeholder="Search Pokemon..."
            sx={{ minWidth: '30%' }}
            onChange={(e) => setSearch(e.target.value)}
            value={search}
          />
        </Grid>
        <Grid container size={12} justifyContent={'center'} mt={3} gap={1}>
          {Object.keys(typeColors).map((type) => (
            <Chip
              label={type as keyof typeof typeColors}
              onClick={() => selectType(type as PokemonType)}
              selected={selectedTypes.includes(type as PokemonType)}
            />
          ))}
        </Grid>
        <Grid
          container
          size={12}
          justifyContent={'center'}
          alignItems={'center'}
          mt={2}
        >
          {pokemons.map(({ id, img, name, types }) => (
            <Grid container key={id} size={{ xs: 12, md: 6, xl: 4 }}>
              <PokemonCard id={id} imgSrc={img} name={name} type={types} />
            </Grid>
          ))}
        </Grid>
      </Grid>
      <Grid container justifyContent={'center'} mb={2}>
        <Button
          variant="contained"
          sx={{ borderRadius: 5 }}
          onClick={() => fetchNextPage()}
        >
          Load More...
        </Button>
      </Grid>
    </Container>
  );
}
