import type { Character } from "../interfaces/character.interface";

export interface Props {
  character: Character;
}

export const CharacterCard = ({ character }: Props) => {
  return (
    <div className="character-card">
      <img src={character.image} alt={character.name} />

      <div className="card-info">
        <h3>{character.name}</h3>
        <p>{character.species}</p>
        <span
          className={`status-badge ${character.status.toLocaleLowerCase()}`}
        >
          {character.status}
        </span>
      </div>
    </div>
  );
};
