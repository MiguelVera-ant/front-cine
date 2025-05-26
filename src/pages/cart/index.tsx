import { useEffect, useState } from "react";
import { Box, Grid, Paper, Typography, Button } from "@mui/material";
import { Snack } from "@/types/snack";
import { Seat } from "@/types/movie";
import { useRouter } from "next/router";

const Cart = () => {
  const router = useRouter();
  const [cart, setCart] = useState<Seat[]>([]);
  const [snacks, setSnacks] = useState<Snack[]>([]);
  const [total, setTotal] = useState(0);

  const CART_KEY = "seat_cart";
  const SNACKS_KEY = "snack_cart";

  useEffect(() => {
    // Cargar carrito de asientos desde localStorage
    const storedSeats = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    setCart(storedSeats);

    // Cargar carrito de snacks desde localStorage
    const storedSnacks = JSON.parse(localStorage.getItem(SNACKS_KEY) || "[]");
    setSnacks(storedSnacks);
  }, []); // Se ejecuta solo una vez cuando el componente se monta

  useEffect(() => {
    // Calcular el total solo cuando se actualicen los asientos o snacks
    const seatTotal = cart.length * 10; // Asumiendo un precio fijo de 10 por asiento
    const snackTotal = snacks.reduce(
      (sum: number, snack: Snack) => sum + (snack.precio || 0),
      0
    );

    setTotal(seatTotal + snackTotal);
  }, [cart, snacks]); // Dependencias solo de 'cart' y 'snacks'

  const handleProceedToPayment = () => {
    // Redirige a la página de pago
    router.push("/payment");
  };

  const handleRemoveSeat = (seatId: number) => {
    const updatedSeats = cart.filter((seat) => seat.id_asiento !== seatId);
    setCart(updatedSeats);
    localStorage.setItem(CART_KEY, JSON.stringify(updatedSeats)); // Actualiza el localStorage
  };

  const handleRemoveSnack = (snackId: number) => {
    const updatedSnacks = snacks.filter((snack) => snack.id_snack !== snackId);
    setSnacks(updatedSnacks);
    localStorage.setItem(SNACKS_KEY, JSON.stringify(updatedSnacks)); // Actualiza el localStorage
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Carrito de Compras
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6">Asientos Seleccionados</Typography>
        {cart.length === 0 ? (
          <Typography>No hay asientos seleccionados.</Typography>
        ) : (
          <Grid container spacing={2}>
            {cart.map((seat) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={seat.id_asiento}>
                <Paper sx={{ p: 2 }}>
                  <Typography>
                    {seat.fila}
                    {seat.numero} - {seat.tipo}
                  </Typography>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => handleRemoveSeat(seat.id_asiento)}
                  >
                    Eliminar
                  </Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6">Snacks Seleccionados</Typography>
        {snacks.length === 0 ? (
          <Typography>No hay snacks seleccionados.</Typography>
        ) : (
          <Grid container spacing={2}>
            {snacks.map((snack) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={snack.id_snack}>
                <Paper sx={{ p: 2 }}>
                  <Typography>
                    {snack.nombre} - ${snack.precio}
                  </Typography>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => handleRemoveSnack(snack.id_snack)}
                  >
                    Eliminar
                  </Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>

      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h6">Total: ${total}</Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={handleProceedToPayment}
          disabled={total === 0}
        >
          Proceder al Pago
        </Button>
      </Box>
    </Box>
  );
};

export default Cart;
