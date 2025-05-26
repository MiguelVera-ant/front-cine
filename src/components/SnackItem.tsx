import { Snack } from "@/types/snack";
import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import IconButton from "@mui/material/IconButton";
import { Box, Typography, Button, Paper } from "@mui/material";

interface SnackItemProps {
  snack: Snack;
}

const SnackItem = ({ snack }: SnackItemProps) => {
  const [cantidad, setCantidad] = useState<number>(0);

  const incrementar = () => {
    if (cantidad < snack.stock) {
      setCantidad(cantidad + 1);
    }
  };

  const decrementar = () => {
    if (cantidad > 0) {
      setCantidad(cantidad - 1);
    }
  };

  const agregarAlCarrito = () => {
    const carrito = JSON.parse(localStorage.getItem("snack_cart") || "[]");

    const itemIndex = carrito.findIndex(
      (item: any) => item.id_snack === snack.id_snack
    );

    if (itemIndex >= 0) {
      carrito[itemIndex].cantidad += cantidad;
    } else {
      carrito.push({ ...snack, cantidad });
    }

    localStorage.setItem("snack_cart", JSON.stringify(carrito));
    alert(`${cantidad} ${snack.nombre} agregado(s) al carrito`);
    setCantidad(0);
  };

  return (
    <Paper
      sx={{
        p: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography variant="h6">{snack.nombre}</Typography>
      <Typography variant="body2" color="textSecondary">
        {snack.categoria}
      </Typography>
      <Typography variant="body1" sx={{ fontWeight: "bold", mt: 1 }}>
        ${snack.precio.toFixed(2)}
      </Typography>
      <Typography variant="body2" color="textSecondary">
        Stock: {snack.stock}
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
        <IconButton onClick={decrementar} disabled={cantidad === 0}>
          <RemoveIcon />
        </IconButton>
        <Typography sx={{ mx: 2 }}>{cantidad}</Typography>
        <IconButton onClick={incrementar} disabled={cantidad >= snack.stock}>
          <AddIcon />
        </IconButton>
      </Box>

      {cantidad > 0 && (
        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
          onClick={agregarAlCarrito}
        >
          Agregar al carrito
        </Button>
      )}
    </Paper>
  );
};

export default SnackItem;
