import GeneralSection from "./GeneralSection";
import MovieGallery from "./MovieGallery";

const TVShows = () => {
  return (
    <>
      <GeneralSection />
      <MovieGallery title="Breaking Bad" query="breaking bad" />
      <MovieGallery title="Stranger Things" query="stranger things" />
      <MovieGallery title="The Witcher" query="the witcher" />
    </>
  );
};

export default TVShows;
