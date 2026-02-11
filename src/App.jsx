// import { useState } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import MyNav from "./components/MyNav";
import AccountPage from "./components/AccountPage";
import GeneralSection from "./components/GeneralSection";
import MovieGallery from "./components/MovieGallery";
import MyFooter from "./components/MyFooter";
import TVShows from "./components/TVShows";
import MovieDetails from "./components/MovieDetails";

function App() {
  return (
    <BrowserRouter>
      <MyNav />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <GeneralSection />
              <MovieGallery title="Harry Potter Saga" query="harry potter" />
              <MovieGallery title="Fast & Furious" query="fast and furious" />
              <MovieGallery title="Il Signore degli Anelli" query="lord of the rings" />
            </>
          }
        />

        <Route path="/account" element={<AccountPage />} />

        <Route path="/tv-shows" element={<TVShows />} />

        <Route path="/movie-details/:movieId" element={<MovieDetails />} />

        <Route path="*" element={<h2>Pagina non trovata</h2>} />
      </Routes>

      <MyFooter />
    </BrowserRouter>
  );
}

export default App;
