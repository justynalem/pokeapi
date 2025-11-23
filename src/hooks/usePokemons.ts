import { useInfiniteQuery } from "@tanstack/react-query";
import type { PokemonType } from "../theme/colors";
import { useState } from "react";

type PokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string; }[];
};

type SinglePokemonResponse = {
  id: number;
  name: string;
  sprites: { other: { home: { front_default: string; }; }; };
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  weight: number;
};

type Pokemon = {
  name: string;
  id: number;
  img: string;
  types: PokemonType[];
};

export const usePokemons = () => {
  const [selectedTypes, setSelectedTypes] = useState<PokemonType[]>([]);
  const [search, setSearch] = useState('');
  const { data, ...rest } = useInfiniteQuery({
    queryKey: ['pokemons'],
    initialPageParam: 'https://pokeapi.co/api/v2/pokemon?offset=0&limit=6',
    queryFn: async ({ pageParam }) => {
      const response = await fetch(pageParam);
      const { results, next, previous } = await response.json() as PokemonListResponse;
      const pokemons: Pokemon[] = await Promise.all(results.map(async ({ url }) => {
        const { id, name, sprites: { other: { home } }, types } = await fetch(url).then(response => response.json()) as SinglePokemonResponse;
        return {
          id,
          name,
          img: home.front_default,
          types: types.map(type => type.type.name) as PokemonType[]
        };
      }));
      return { next, previous, pokemons };
    },
    getPreviousPageParam: page => page.previous,
    getNextPageParam: page => page.next,
    select: page => page.pages.map(p => p.pokemons)
  });

  const selectType = (type: PokemonType) => {
    setSelectedTypes(types => {
      if (types.includes(type)) {
        return types.filter(alreadyType => alreadyType !== type);
      }
      return [...types, type];
    });
  };
  const filteredPokemons = (data?.flat() ?? []).filter(pokemon => {
    console.log(search);
    if (Boolean(search) && selectedTypes.length > 0) {
      return pokemon.name.toLowerCase().includes(search.toLowerCase()) && pokemon.types.some(type => selectedTypes.includes(type));
    }
    if (Boolean(search) && selectedTypes.length < 1) {
      return pokemon.name.toLowerCase().includes(search.toLowerCase());
    }

    if (!search && selectedTypes.length > 0) {
      return pokemon.types.some(type => selectedTypes.includes(type));
    }
    return pokemon;
  });

  return { pokemons: filteredPokemons, ...rest, selectedTypes, selectType, search, setSearch };
};