import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";
import { CharacterList } from "./rickandmorty/components/CharacterList";
import { useCharacters } from "./rickandmorty/hooks/useCharacters";

export const RickAndMortyApp = () => {
  const { characters, error, isLoading, handleSearch } = useCharacters();

  return (
    <div>
      <CustomHeader
        title="The Rick-O-Pedia"
        description="Buscador de personajes de Rick & Morty"
      />

      <SearchBar onQuery={handleSearch} />

      {isLoading && <p className="status-message">Cargando...</p>}
      {error && <p className="status-message error">{error}</p>}

      <CharacterList characters={characters} />
    </div>
  );
};
