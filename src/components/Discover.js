import React, { useRef, useEffect } from 'react';
import axios from 'axios';
import { useInfiniteQuery } from '@tanstack/react-query';
import PokemonCard from './PokemonCard';

const LIMIT = 6;

function Discover() {
  const loadMoreRef = useRef(null);

  // Fetching paginated Pokémon
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['pokemon'],
    queryFn: async ({ pageParam = 0 }) => {
      const response = await axios.get(`https://pokeapi.co/api/v2/pokemon?offset=${pageParam}&limit=${LIMIT}`);
      const results = await Promise.all(
        response.data.results.map(async (pokemon) => {
          const res = await axios.get(pokemon.url);
          return res.data;
        })
      );
      return { results, nextOffset: pageParam + LIMIT };
    },
    getNextPageParam: (lastPage) => lastPage?.nextOffset,
  });

  // Infinite scroll logic using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => {
      if (loadMoreRef.current) observer.unobserve(loadMoreRef.current);
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-6">
      {data?.pages.map((page, i) =>
        page.results.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))
      )}

      <div ref={loadMoreRef} className="col-span-full text-center my-4 text-white">
        {isFetchingNextPage ? 'Loading more Pokemon...' : ''}
      </div>
    </div>
  );
}

export default Discover;
