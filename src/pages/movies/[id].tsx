// src/pages/[id].tsx
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getMovie, getFunciones } from "@/utils/data";
import MovieDetail from "@/components/MovieDetail";
import { Movie, Funciones } from "@/types/movie";

const MoviePage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const [movie, setMovie] = useState<Movie | null>(null);
  const [showtimes, setShowtimes] = useState<Funciones[]>([]);

  useEffect(() => {
    if (!router.isReady || !id) return;

    const loadMovieDetails = async () => {
      const movieData = await getMovie(Number(id));
      if (movieData) {
        setMovie(movieData);

        const funcionesData = await getFunciones(Number(id));
        setShowtimes(funcionesData);
      }
    };

    loadMovieDetails();
  }, [id, router.isReady]);

  if (!movie) return <div>Loading...</div>;

  return <MovieDetail movie={movie} showtimes={showtimes} />;
};

export default MoviePage;
