// src/pages/[id].tsx
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getMovie, getFunciones } from "@/utils/data";
import MovieDetail from "@/components/MovieDetail"; // Componente que contiene la lógica de presentación de detalles
import { Movie, Funciones } from "@/types/movie"; // Tipos de datos para la película y funciones

const MoviePage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query; // Obtener el ID de la película de la URL

  const [movie, setMovie] = useState<Movie | null>(null); // Detalles de la película
  const [showtimes, setShowtimes] = useState<Funciones[]>([]); // Funciones disponibles para la película

  useEffect(() => {
    if (!router.isReady || !id) return; // Esperar a que Next.js esté listo y tengamos el ID de la URL

    // Cargar los detalles de la película y las funciones asociadas
    const loadMovieDetails = async () => {
      const movieData = await getMovie(Number(id)); // Obtener datos de la película
      if (movieData) {
        setMovie(movieData);

        const funcionesData = await getFunciones(Number(id)); // Obtener funciones para la película
        setShowtimes(funcionesData);
      }
    };

    loadMovieDetails();
  }, [id, router.isReady]);

  if (!movie) return <div>Loading...</div>;

  return <MovieDetail movie={movie} showtimes={showtimes} />;
};

export default MoviePage;
