import type { Character } from "../interfaces/character.interface";
import { CharacterCard } from "./CharacterCard";

export interface Props {
  characters: Character[];
}

export const CharacterList = ({ characters }: Props) => {
  return (
    <div className="characters-grid">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
};
