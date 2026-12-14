import PreviousSearch from "./gifs/components/PreviousSearch";

import CustomHeader from "./shared/components/CustomHeader";
import CustomSearch from "./shared/components/CustomSearch";
import GifList from "./gifs/components/GifList";

import { mockGifs } from "./mock-data/gifs.mock";
import { useState } from "react";

const GifsApp = () => {
  const [previousTerms, setPreviousTerms] = useState(["arreglo con useState"]);

  const handleTermClicked = (term: string) => {
    console.log({ term });
  };

  const handleSearch = (search: string) => {
    console.log({ search });
  };

  return (
    <>
      {/*Header*/}
      <CustomHeader
        title="Generador de gifs"
        description="Busca tus gifs favoritos"
        warning="Edison Perez - DevTalles"
      />

      {/*Search*/}
      <CustomSearch
        buttonText="Buscar"
        buttonType="text"
        onSearch={handleSearch}
      />

      {/*Busquedas previas*/}
      <PreviousSearch
        previosSearch={previousTerms}
        onLabelClicked={handleTermClicked}
      />

      {/*gifs*/}
      <GifList gifs={mockGifs} />
    </>
  );
};

export default GifsApp;
