import { Showtime, Seat, Movie } from "../types/movie";
import { Paper, Typography, Avatar, Button, Box } from "@mui/material";
import { Schedule as ScheduleIcon } from "@mui/icons-material";
import { useState } from "react";
import SeatSelection from "./SeatSelection";
import Cart from "./Cart";

interface ShowtimesProps {
  movies: Movie[];
}

const Showtimes: React.FC<ShowtimesProps> = ({ movies }) => {
  const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(
    null
  );
  const [cart, setCart] = useState<{ movieTitle: string; seats: Seat[] }[]>([]);

  const handleShowtimeSelect = (showtime: Showtime, movieTitle: string) => {
    setSelectedShowtime(showtime);
  };

  const handleBack = () => {
    setSelectedShowtime(null);
  };

  const handleConfirmSelection = (
    selectedSeats: Seat[],
    ticketCount: number
  ) => {
    console.log("Asientos seleccionados:", selectedSeats);
    console.log("Cantidad de boletos:", ticketCount);

    setCart((prevCart) => [
      ...prevCart,
      {
        movieTitle: selectedShowtime?.sala ?? "Película no definida",
        seats: selectedSeats,
      },
    ]);

    setSelectedShowtime(null);
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleConfirmPurchase = () => {
    alert("Compra confirmada. ¡Gracias por tu compra!");
    handleClearCart();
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
    <Box
      sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <Cart
        cartItems={cart}
        onClear={handleClearCart}
        onConfirm={handleConfirmPurchase}
      />

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          justifyContent: "space-between",
          marginTop: 2,
        }}
      >
        {movies.map((movie, movieIndex) => (
          <Box
            key={movieIndex}
            sx={{
              flexBasis: "30%",
              maxWidth: "30%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            {movie.showtimes?.map((showtime, showtimeIndex) => (
              <Paper
                key={showtimeIndex}
                elevation={2}
                sx={{ p: 2, textAlign: "center", width: "100%" }}
              >
                <Avatar sx={{ bgcolor: "primary.main", mb: 1, mx: "auto" }}>
                  <ScheduleIcon />
                </Avatar>
                <Typography variant="h6" component="div">
                  {new Date(showtime.fecha_hora).toLocaleString("es-ES", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  {showtime.sala}
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleShowtimeSelect(showtime, movie.titulo)}
                >
                  Seleccionar
                </Button>
              </Paper>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Showtimes;
