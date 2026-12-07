

interface CustomSearchProps {
    placeholder?: string;
    buttonText: string;
    buttonType: string;
}



const CustomSearch = ( {placeholder = 'Busca tus gifs', buttonText, buttonType}: CustomSearchProps) => {
  return (
    <div className="search-container">
      <input type={buttonType} placeholder={placeholder} />
      <button>{buttonText}</button>
    </div>
  );
};

export default CustomSearch;
