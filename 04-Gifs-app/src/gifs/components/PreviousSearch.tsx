

interface propsPreviosSearch {
  previosSearch :string[];

}


const PreviousSearch = ({previosSearch}: propsPreviosSearch) => {


    return (
        <div className="previous-searches">
        <h2>Busquedas previas</h2>
        <ul className="previous-searches-list">
          {
            previosSearch.map((previosSearch => (
              <li key={previosSearch}>{previosSearch}</li>
              
            )
            ))
          }
          
        </ul>
      </div>
    );
}

export default PreviousSearch;
