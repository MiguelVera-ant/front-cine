import React, { useState } from "react";
import SeatSelection from "./SeatSelection";
import { Box, Typography, Button, Paper, Avatar } from "@mui/material";
import { Schedule as ScheduleIcon } from "@mui/icons-material";
import { Showtime, Movie, Funciones } from "../types/movie";

interface MovieDetailProps {
  movie: Movie;
  showtimes: Funciones[];
}

const MovieDetail: React.FC<MovieDetailProps> = ({ movie, showtimes }) => {
  const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(
    null
  );

  const handleShowtimeSelect = (showtime: Showtime) => {
    console.log("Showtime seleccionado:", showtime);
    setSelectedShowtime(showtime);
  };

  const handleBack = () => {
    setSelectedShowtime(null);
  };

  const handleConfirmSelection = (
    selectedSeats: any[],
    ticketCount: number
  ) => {
    alert(
      `Reserva confirmada para ${ticketCount} boleto(s) en asientos: ${selectedSeats
        .map((s) => `${s.row}${s.number}`)
        .join(", ")}`
    );
    setSelectedShowtime(null);
  };

  if (selectedShowtime) {
    return (
      <SeatSelection
        showtime={selectedShowtime}
        onBack={handleBack}
        onConfirm={handleConfirmSelection}
      />
    );
  }

  return (
    <Box sx={{ py: 4 }}>
      <Box display="flex" gap="20px" borderBottom="1px solid #ccc" pb={4}>
        <img
          src={
            movie.imagen ||
            "https://via.placeholder.com/200x300?text=Sin+Imagen"
          }
          alt={movie.titulo}
          style={{ width: "200px", borderRadius: "10px" }}
        />
        <Box>
          <Typography variant="h4">{movie.titulo}</Typography>
          <Typography variant="body1" paragraph>
            {movie.sinopsis}
          </Typography>
          <Typography variant="body2">
            🎬 Duración: {movie.duracion_minutos} minutos
          </Typography>
          <Typography variant="body2">
            📚 Clasificación: {movie.clasificacion}
          </Typography>
        </Box>
      </Box>

      <Box padding="20px">
        {showtimes.length === 0 ? (
          <Typography variant="h6">No hay funciones disponibles.</Typography>
        ) : (
          showtimes.map((showtime) => (
            <Paper
              key={showtime.id_funcion}
              elevation={2}
              sx={{ p: 2, mb: 2, textAlign: "center" }}
            >
              <Avatar sx={{ bgcolor: "primary.main", mb: 1, mx: "auto" }}>
                <ScheduleIcon />
              </Avatar>
              <Typography variant="h6">
                {new Date(showtime.fecha_hora).toLocaleString("es-ES", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Typography>
              <Typography variant="body2">Sala: {showtime.sala}</Typography>
              <Typography variant="body2">
                Formato: {showtime.formato}
              </Typography>
              <Typography variant="body2">Idioma: {showtime.idioma}</Typography>
              <Button
                variant="outlined"
                size="small"
                onClick={() => handleShowtimeSelect(showtime)}
              >
                Seleccionar
              </Button>
            </Paper>
          ))
        )}
      </Box>
    </Box>
  );
};

export default MovieDetail;
