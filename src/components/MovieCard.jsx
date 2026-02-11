import { Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <Card className="bg-dark border-0" onClick={() => navigate(`/movie-details/${movie.imdbID}`)} style={{ cursor: "pointer" }}>
      <Card.Img variant="top" src={movie.Poster} alt={movie.Title} style={{ height: "380px", objectFit: "cover" }} className="movie-poster" />
    </Card>
  );
};

export default MovieCard;
