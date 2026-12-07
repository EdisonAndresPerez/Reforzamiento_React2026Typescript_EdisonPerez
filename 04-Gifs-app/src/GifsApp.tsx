import PreviousSearch from "./gifs/components/PreviousSearch";

import CustomHeader from "./shared/components/CustomHeader";
import CustomSearch from "./shared/components/CustomSearch";
import GifList from "./gifs/components/GifList";

import { mockGifs } from "./mock-data/gifs.mock";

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
      <CustomSearch buttonText="Buscar" buttonType="text" />

      {/*Busquedas previas*/}
      <PreviousSearch previosSearch={['Goku', 'Once piece', 'DevTalles']} />

      {/*gifs*/}
      <GifList gifs={mockGifs} />
    </>
  );
};

export default GifsApp;
