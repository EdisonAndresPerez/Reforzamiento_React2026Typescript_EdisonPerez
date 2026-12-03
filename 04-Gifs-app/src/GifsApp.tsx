const GifsApp = () => {
  return (
    <>
      <div className="content-center">
        <h1>Generador de gifs</h1>
        <p>Busca tus gifs favoritos</p>
        <span>Edison Perez - DevTalles</span>
      </div>

      <div className="search-container">
        <input type="text" placeholder="Escribe tu  Gifs" />
        <button>Buscar</button>
      </div>

      <div className="previous-searches">
        <h2>Busquedas previas</h2>
        <ul className="previous-searches-list">
          <li>Goku</li>
          <li>Naruto</li>
          <li>Tortugas ninja</li>
        </ul>
      </div>

        <div className="gifs-container">

        </div>



    </>
  );
};

export default GifsApp;
