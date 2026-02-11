import { useEffect, useState } from "react";
import { Carousel, Row, Col, Spinner, Alert } from "react-bootstrap";
import MovieCard from "./MovieCard";

const MovieGallery = ({ title, query }) => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setIsLoading(true);

        const response = await fetch(`https://www.omdbapi.com/?apikey=2a4f98bc&s=${query}&type=movie`);

        if (!response.ok) {
          throw new Error("Errore nel fetch");
        }

        const data = await response.json();

        setMovies(data.Search ? data.Search.slice(0, 6) : []);
        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setIsError(true);
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [query]);

  return (
    <>
      <h5 className="text-white mt-5 mb-3 px-4">{title}</h5>

      {isLoading && (
        <div className="text-center">
          <Spinner animation="border" variant="light" />
        </div>
      )}

      {isError && <Alert variant="danger">Errore nel caricamento film</Alert>}

      {!isLoading && !isError && (
        <Carousel indicators={false}>
          <Carousel.Item>
            <Row className="g-2 px-4">
              {movies.map((movie) => (
                <Col xs={6} md={4} lg={2} key={movie.imdbID}>
                  <MovieCard movie={movie} />
                </Col>
              ))}
            </Row>
          </Carousel.Item>
        </Carousel>
      )}
    </>
  );
};

export default MovieGallery;
