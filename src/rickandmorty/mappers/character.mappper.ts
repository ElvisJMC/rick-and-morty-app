import type { Character } from "../interfaces/character.interface";
import type { Result } from "../interfaces/rick-and-morty.response";

export const characterMapper = (character: Result): Character => {
  return {
    id: character.id,
    name: character.name,
    status: character.status,
    species: character.species,
    image: character.image,
  };
};
