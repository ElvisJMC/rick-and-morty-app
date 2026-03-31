import { useState, useRef, useCallback } from "react";
import { getCharacters } from "../actions/get-characters.action.api";
import type { Character } from "../interfaces/character.interface";

export const useCharacters = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setLoading] = useState<boolean>(false);

  const cache = useRef<Record<string, Character[]>>({});

  const handleSearch = useCallback(async (term: string) => {
    if (cache.current[term]) {
      setCharacters(cache.current[term]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await getCharacters(term);
      cache.current[term] = result;
      setCharacters(result);
    } catch (error) {
      console.error(error);
      setError("¡ERROR DE DIMENSIÓN!");
      setCharacters([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    // Values:
    characters,
    error,
    isLoading,

    // Methods / Actions:
    handleSearch,
  };
};
