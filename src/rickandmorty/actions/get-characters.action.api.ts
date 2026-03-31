import type { Character } from "../interfaces/character.interface";
import type { rickAndMortyResponse } from "../interfaces/rick-and-morty.response";
import { characterMapper } from "../mappers/character.mappper";
import { rickAndMortyApi } from "../api/rick-and-morty.api";

export const getCharacters = async (name: string): Promise<Character[]> => {
  const response = await rickAndMortyApi.get<rickAndMortyResponse>(
    "/character",
    {
      params: { name },
    },
  );

  return response.data.results.map(characterMapper);
};
