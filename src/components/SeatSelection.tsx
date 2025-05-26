import { useState, useEffect } from "react";
import { Showtime, Seat } from "../types/movie";
import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Chair, ArrowBack } from "@mui/icons-material";
import { getAsientos } from "../utils/data";
import { useRouter } from "next/router";

interface SeatSelectionProps {
  showtime: Showtime;
  onBack: () => void;
  onConfirm: (selectedSeats: Seat[], ticketCount: number) => void;
}

const SeatSelection: React.FC<SeatSelectionProps> = ({
  showtime,
  onBack,
  onConfirm,
}) => {
  const router = useRouter();
  const [seats, setSeats] = useState<Seat[][]>([]);
  const [loading, setLoading] = useState(true);
  const [ticketCount, setTicketCount] = useState(1);
  const [openDialog, setOpenDialog] = useState(false);
  const [cart, setCart] = useState<Seat[]>([]);
  const [confirmado, setConfirmado] = useState(false);

  const CART_KEY = `seat_cart`;

  useEffect(() => {
    const fetchSeats = async () => {
      setLoading(true);
      const flatSeats = await getAsientos(showtime.id_funcion);

      const storedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

      const flatWithAvailability = flatSeats.map((seat) => {
        const inCart = storedCart.find(
          (s: Seat) => s.id_asiento === seat.id_asiento
        );
        return {
          ...seat,
          funcion_id: showtime.id_funcion,
          selected: false,
          available: !inCart,
        };
      });

      const grouped = groupSeatsByRow(flatWithAvailability);
      setSeats(grouped);
      setCart(storedCart);
      setLoading(false);
    };

    fetchSeats();
  }, [showtime]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [confirmado]);

  const groupSeatsByRow = (flatSeats: Seat[]): Seat[][] => {
    const grouped: { [fila: string]: Seat[] } = {};
    flatSeats.forEach((seat) => {
      if (!grouped[seat.fila]) grouped[seat.fila] = [];
      grouped[seat.fila].push({ ...seat });
    });

    return Object.keys(grouped)
      .sort()
      .map((fila) =>
        grouped[fila].sort((a, b) => Number(a.numero) - Number(b.numero))
      );
  };

  const toggleSeat = (rowIndex: number, seatIndex: number) => {
    const seat = seats[rowIndex][seatIndex];
    if (seat.ocupado) return;

    const updatedSeats = seats.map((row, rIdx) =>
      row.map((s, sIdx) =>
        rIdx === rowIndex && sIdx === seatIndex
          ? { ...s, selected: !s.selected }
          : s
      )
    );
    setSeats(updatedSeats);
  };

  const selectedSeats = seats.flat().filter((seat) => seat.selected);

  const handleConfirm = () => {
    if (selectedSeats.length === 0) return;
    setOpenDialog(true);
  };

  const handleFinalConfirm = () => {
    const newCart = [...cart];
    selectedSeats.forEach((seat) => {
      if (!newCart.find((s) => s.id_asiento === seat.id_asiento)) {
        newCart.push({ ...seat });
      }
    });

    // Marcar como no disponibles
    const updatedSeats = seats.map((row) =>
      row.map((seat) =>
        seat.selected ? { ...seat, selected: false, available: false } : seat
      )
    );

    setSeats(updatedSeats);
    setCart(newCart);
    setOpenDialog(false);
    setTicketCount(1);
  };

  const handleRemoveFromCart = (seatToRemove: Seat) => {
    setCart((prevCart) =>
      prevCart.filter((seat) => seat.id_asiento !== seatToRemove.id_asiento)
    );

    const updatedSeats = seats.map((row) =>
      row.map((seat) =>
        seat.id_asiento === seatToRemove.id_asiento
          ? { ...seat, available: true }
          : seat
      )
    );
    setSeats(updatedSeats);
  };

  const handleClearCart = () => {
    setCart([]);
    const updatedSeats = seats.map((row) =>
      row.map((seat) => ({
        ...seat,
        available: true,
      }))
    );
    setSeats(updatedSeats);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <IconButton onClick={onBack} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Typography variant="h5">
          Seat Selection - {showtime.sala} - {showtime.fecha_hora}
        </Typography>
      </Box>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
          <Box
            sx={{
              width: "80%",
              height: "32px",
              backgroundColor: "primary.main",
              borderRadius: "4px",
              mb: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{ color: "white", fontWeight: "bold", letterSpacing: 2 }}
            >
              PANTALLA
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={1} justifyContent="center">
          {seats.map((row, rowIndex) => (
            <Grid key={rowIndex} size={12}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 1,
                  justifyContent: "center",
                }}
              >
                <Typography sx={{ width: "30px", textAlign: "center", mr: 1 }}>
                  {row[0].fila}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                    justifyContent: "center",
                  }}
                >
                  {row.map((seat, seatIndex) => (
                    <Box
                      key={seat.id_asiento}
                      onClick={() => toggleSeat(rowIndex, seatIndex)}
                      sx={{
                        width: "30px",
                        height: "30px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: seat.selected
                          ? "secondary.main"
                          : seat.ocupado
                          ? "grey.500"
                          : seat.tipo === "VIP"
                          ? "success.main"
                          : "primary.main",
                        color: "white",
                        borderRadius: "4px",
                        cursor: !seat.ocupado ? "pointer" : "not-allowed",
                        "&:hover": {
                          opacity: !seat.ocupado ? 0.8 : 1,
                        },
                      }}
                    >
                      <Chair fontSize="small" />
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="body1">
          Selected seats: {selectedSeats.length}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={handleConfirm}
          disabled={selectedSeats.length === 0}
        >
          Add to cart
        </Button>
      </Box>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6">Shopping Cart</Typography>
        <Grid container spacing={2} sx={{ mt: 2 }}>
          {cart.map((seat) => (
            <Grid key={seat.id_asiento}>
              <Paper sx={{ p: 2, display: "flex", alignItems: "center" }}>
                <Typography sx={{ mr: 2 }}>
                  {seat.fila}
                  {seat.numero}
                  {seat.tipo === "VIP" ? " (VIP)" : ""}
                </Typography>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={() => handleRemoveFromCart(seat)}
                >
                  Remove
                </Button>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            mt: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button variant="outlined" color="error" onClick={handleClearCart}>
            Empty cart
          </Button>
          <Typography variant="body1">Total tickets: {cart.length}</Typography>
          <Button
            variant="contained"
            color="success"
            onClick={() => {
              setConfirmado(true);
              router.push("/snacks");
            }}
            disabled={cart.length === 0}
          >
            Confirmar boletos
          </Button>
        </Box>
      </Box>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Confirmar Selección</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            Seleccionaste {selectedSeats.length} asiento(s):
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2, fontWeight: "bold" }}
          >
            {selectedSeats
              .map((seat) => `${seat.fila}${seat.numero} (${seat.tipo})`)
              .join(", ")}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            onClick={handleFinalConfirm}
            color="primary"
            variant="contained"
          >
            Confirmar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SeatSelection;
