import { Paper, Typography, Button, Box } from "@mui/material";
import { Seat } from "../types/movie";

interface CartProps {
  cartItems: { movieTitle: string; seats: Seat[] }[];
  onClear: () => void;
  onConfirm: () => void;
}

const Cart: React.FC<CartProps> = ({ cartItems, onClear, onConfirm }) => {
  return (
    <Box sx={{ width: "100%", maxWidth: "500px", marginBottom: 2 }}>
      <Paper elevation={2} sx={{ padding: 2 }}>
        <Typography variant="h5" gutterBottom>
          Carrito de Compras
        </Typography>

        {cartItems.length === 0 ? (
          <Typography variant="body1">
            No hay elementos en el carrito
          </Typography>
        ) : (
          cartItems.map((item, index) => (
            <Box key={index} sx={{ marginBottom: 2 }}>
              <Typography variant="h6">{item.movieTitle}</Typography>
              <Typography variant="body2">
                Asientos:{" "}
                {item.seats
                  .map((seat, seatIndex) => `${seat.fila}${seat.numero}`)
                  .join(", ")}
              </Typography>
            </Box>
          ))
        )}

        <Box
          sx={{
            marginTop: 2,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Button variant="outlined" onClick={onClear}>
            Vaciar carrito
          </Button>
          <Button variant="contained" color="primary" onClick={onConfirm}>
            Confirmar compra
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Cart;
