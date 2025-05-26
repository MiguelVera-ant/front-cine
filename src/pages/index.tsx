import { Container, Typography, Box } from "@mui/material";
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { fetchMovies } from "../utils/data";
import type { Movie } from "../types/movie";

const Home: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const cargarPeliculas = async () => {
      const data = await fetchMovies();
      setMovies(data);
    };
    cargarPeliculas();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h1" component="h1" gutterBottom sx={{ mb: 4 }}>
        Cartelera de Cine
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 4,
        }}
      >
        {movies.map((movie) => (
          <Box
            key={movie.id_pelicula}
            sx={{
              width: { xs: "100%", sm: "48%", md: "30%" },
            }}
          >
            <MovieCard movie={movie} />
          </Box>
        ))}
      </Box>
    </Container>
  );
};

export default Home;
