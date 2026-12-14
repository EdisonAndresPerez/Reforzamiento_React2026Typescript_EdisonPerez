import { useState } from "react";

interface CustomSearchProps {
  placeholder?: string;
  buttonText: string;
  buttonType: string;

  onSearch: (search: string) => void;
}

const CustomSearch = ({
  placeholder = "Busca tus gifs",
  buttonText,
  buttonType,
  onSearch,
}: CustomSearchProps) => {
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    onSearch(search);
  };

  return (
    <div className="search-container">
      <input
        type={buttonType}
        placeholder={placeholder}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <button
      onClick={handleSearch}
      >{buttonText}</button>
    </div>
  );
};

export default CustomSearch;
