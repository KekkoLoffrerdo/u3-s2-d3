import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Spinner, Alert } from "react-bootstrap";

const MovieDetails = () => {
  const { movieId } = useParams();

  const [movie, setMovie] = useState(null);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const TOKEN =
    "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTczNDFkZDg1ZTNiMTAwMTViNWVkYmEiLCJpYXQiOjE3NzAzMDA4OTksImV4cCI6MTc3MTUxMDQ5OX0.kOJ4boJJxDzwYWoMBtyvcBD376BMN0QxAdfPYLCBjWU";

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setIsLoading(true);

        const movieResponse = await fetch(`https://www.omdbapi.com/?apikey=2a4f98bc&i=${movieId}`);
        const movieData = await movieResponse.json();
        setMovie(movieData);

        const commentResponse = await fetch(`https://striveschool-api.herokuapp.com/api/comments/${movieId}`, {
          headers: {
            Authorization: TOKEN,
          },
        });

        const commentsData = await commentResponse.json();
        setComments(commentsData);

        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setIsError(true);
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [movieId]);

  return (
    <Container className="mt-5 text-white">
      {isLoading && (
        <div className="text-center">
          <Spinner animation="border" variant="light" />
        </div>
      )}

      {isError && <Alert variant="danger">Errore nel caricamento</Alert>}

      {!isLoading && !isError && movie && (
        <>
          <h2>{movie.Title}</h2>
          <img src={movie.Poster} alt={movie.Title} className="mb-3" />
          <p>{movie.Plot}</p>

          <h4 className="mt-4">Commenti</h4>
          {comments.length === 0 && <p>Nessun commento disponibile</p>}

          {comments.map((c) => (
            <div key={c._id} className="mb-2">
              <strong>{c.rate}/5</strong> - {c.comment}
            </div>
          ))}
        </>
      )}
    </Container>
  );
};

export default MovieDetails;
