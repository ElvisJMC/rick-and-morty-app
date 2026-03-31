import { useEffect, useState } from "react";

export interface Props {
  onQuery: (term: string) => void;
}

export const SearchBar = ({ onQuery }: Props) => {
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    if (searchTerm.trim().length === 0) return;

    const timer = setTimeout(() => {
      const cleanTerm = searchTerm.trim().toLocaleLowerCase();
      onQuery(cleanTerm);
    }, 700);

    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm, onQuery]);

  return (
    <div className="search-container">
      <input
        type="text"
        value={searchTerm}
        placeholder="Buscar personaje"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};
