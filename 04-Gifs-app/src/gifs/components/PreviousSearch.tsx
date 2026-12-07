interface propsPreviosSearch {
  previosSearch: string[];

  onLabelClicked : (term: string) => void;
}

const PreviousSearch = ({ previosSearch, onLabelClicked }: propsPreviosSearch) => {
  return (
    <div className="previous-searches">
      <h2>Busquedas previas</h2>
      <ul className="previous-searches-list">
        {previosSearch.map((previosSearch) => (
          <li
          key={previosSearch}
          onClick={() => onLabelClicked(previosSearch)} 
          >
            {previosSearch}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PreviousSearch;
