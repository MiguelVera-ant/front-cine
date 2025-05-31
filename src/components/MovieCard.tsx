import { Movie } from "../types/movie";
import {
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import Link from "next/link";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <Link href={`/movies/${movie.id_pelicula}`} passHref>
      <Card
        sx={{
          maxWidth: 345,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardActionArea
          sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
        >
          <CardMedia
            component="img"
            height="400"
            image={movie.imagen}
            alt={movie.titulo}
            sx={{ objectFit: "cover" }}
          />
          <CardContent sx={{ flexGrow: 1 }}>
            <Typography gutterBottom variant="h5" component="div">
              {movie.titulo}
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="body2" color="text.secondary">
                {movie.duracion_minutos} Minutos
              </Typography>
              {movie.fecha_estreno && (
                <Typography variant="body2" color="text.secondary">
                  Estreno: {new Date(movie.fecha_estreno).toLocaleDateString()}
                </Typography>
              )}
              {movie.clasificacion && (
                <Typography variant="body2" color="text.secondary">
                  Clasificación: {movie.clasificacion}
                </Typography>
              )}
            </Box>
          </CardContent>
        </CardActionArea>
      </Card>
    </Link>
  );
};

export default MovieCard;
