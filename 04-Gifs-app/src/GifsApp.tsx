import { mockGifs } from "./mock-data/gifs.mock";

import CustomHeader from "./shared/components/CustomHeader";

const GifsApp = () => {
  return (
    <>
      {/*Header*/}
      <CustomHeader
        title="Generador de gifs"
        description="Busca tus gifs favoritos"
        warning="Edison Perez - DevTalles"
      />

      {/*Search*/}
      <div className="search-container">
        <input type="text" placeholder="Escribe tu  Gifs" />
        <button>Buscar</button>
      </div>

      {/*Busquedas previas*/}
      <div className="previous-searches">
        <h2>Busquedas previas</h2>
        <ul className="previous-searches-list">
          <li>Goku</li>
          <li>Naruto</li>
          <li>Tortugas ninja</li>
        </ul>
      </div>

      {/* */}
      <div className="gifs-container">
        {mockGifs.map((gif) => (
          <div key={gif.id} className="gif-card">
            <img src={gif.url} alt={gif.title} />
            <h3>{gif.title}</h3>
            <p>
              {gif.width} x {gif.height}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default GifsApp;
