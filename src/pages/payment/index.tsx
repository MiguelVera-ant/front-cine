import { useState, useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  SelectChangeEvent,
  Alert,
} from "@mui/material";
import { getClient, getCajero } from "@/utils/data";
import { Client } from "@/types/client";
import { Empleado } from "@/types/empleado";
import axios from "axios";
import { useRouter } from "next/router";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const Payment = () => {
  const router = useRouter();
  const [clientDoc, setClientDoc] = useState("");
  const [cashierDoc, setCashierDoc] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [infoVenta, setInfoVenta] = useState({ boleto_id: 0, venta_id: 0 });

  const [clientData, setClientData] = useState<Client | null>(null);
  const [cashierData, setCashierData] = useState<Empleado | null>(null);

  const [clientError, setClientError] = useState(false);
  const [cashierError, setCashierError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [subtotal, setSubtotal] = useState(0);
  const [descuento, setDescuento] = useState(0);
  const [totalFinal, setTotalFinal] = useState(0);

  const handleClientDocChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setClientDoc(e.target.value);
    setClientError(false);
  };

  const handleCashierDocChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCashierDoc(e.target.value);
    setCashierError(false);
  };

  const handlePaymentMethodChange = (e: SelectChangeEvent<string>) => {
    setPaymentMethod(e.target.value);
  };

  const handleClientBlur = async () => {
    if (!clientDoc) return;
    const result = await getClient(clientDoc);
    if (result) {
      setClientData(result);
      setClientError(false);
    } else {
      setClientData(null);
      setClientError(true);
    }
  };

  const handleCashierBlur = async () => {
    if (!cashierDoc) return;
    const result = await getCajero(cashierDoc);
    if (result) {
      setCashierData(result);
      setCashierError(false);
    } else {
      setCashierData(null);
      setCashierError(true);
    }
  };

  useEffect(() => {
    const seatCart = JSON.parse(localStorage.getItem("seat_cart") || "[]");
    const snackCart = JSON.parse(localStorage.getItem("snack_cart") || "[]");

    const seatTotal = seatCart.length * 10;
    const snackTotal = snackCart.reduce(
      (sum: number, snack: any) =>
        sum + (snack.precio || 0) * (snack.cantidad || 1),
      0
    );

    const rawSubtotal = seatTotal + snackTotal;
    setSubtotal(rawSubtotal);

    const porcentaje = clientData?.descuento_personalizado || 0;
    setDescuento(porcentaje);

    const descuentoValor = (rawSubtotal * porcentaje) / 100;
    const totalConDescuento = rawSubtotal - descuentoValor;

    setTotalFinal(totalConDescuento);
  }, [clientData]);

  const handleSubmitPayment = async () => {
    if (!clientData || !cashierData || !paymentMethod) return;

    try {
      const seatCart = JSON.parse(localStorage.getItem("seat_cart") || "[]");
      const snackCart = JSON.parse(localStorage.getItem("snack_cart") || "[]");

      if (seatCart.length === 0 && snackCart.length === 0) {
        alert("No hay boletos ni snacks en el carrito.");
        return;
      }

      const boletosIds: number[] = [];
      let lastVentaId = 0;

      for (const seat of seatCart) {
        if (seat.selected) {
          try {
            let res = await axios.post(`${API_URL}/comprar_boleto`, {
              cliente_id: clientData.id_persona,
              funcion_id: seat.funcion_id,
              asiento_id: seat.id_asiento,
              tipo_boleto: seat.tipo,
              metodo_pago: paymentMethod,
              empleado_id: cashierData.id_persona,
            });

            if (res.data.boleto_id) {
              boletosIds.push(res.data.boleto_id);
            }
            if (res.data.venta_id) {
              lastVentaId = res.data.venta_id;
            }
          } catch (error) {
            console.error("Error al comprar boleto:", error);
            setErrorMessage("Hubo un error al comprar los boletos.");
            return;
          }
        }
      }

      for (const snack of snackCart) {
        if (snack.cantidad > 0) {
          try {
            let res = await axios.post(`${API_URL}/comprar_snack`, {
              cliente_id: clientData.id_persona,
              snack_id: snack.id_snack,
              cantidad: snack.cantidad,
              empleado_id: cashierData.id_persona,
              metodo_pago: paymentMethod,
            });
          } catch (error) {
            console.error("Error al comprar snack:", error);
            setErrorMessage("Hubo un error al comprar los snacks.");
            return;
          }
        }
      }

      alert(
        "Compra realizada con éxito!\n" +
          "BOLETOS: " +
          boletosIds.join(", ") +
          "\n" +
          "FACTURA No: " +
          lastVentaId
      );
      localStorage.removeItem("seat_cart");
      localStorage.removeItem("snack_cart");
      router.push("/");
    } catch (error) {
      console.error("Error al realizar la compra:", error);
      setErrorMessage("Hubo un error al procesar la compra.");
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Información de Pago
      </Typography>

      <Box sx={{ mb: 3 }}>
        <TextField
          label="Documento del Cliente"
          variant="outlined"
          fullWidth
          value={clientDoc}
          onChange={handleClientDocChange}
          onBlur={handleClientBlur}
          sx={{ mb: 2 }}
        />
        {clientError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Cliente no encontrado.
          </Alert>
        )}
        {clientData && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Cliente: {clientData.nombre} {clientData.apellido}
          </Alert>
        )}

        <TextField
          label="Documento del Cajero"
          variant="outlined"
          fullWidth
          value={cashierDoc}
          onChange={handleCashierDocChange}
          onBlur={handleCashierBlur}
          sx={{ mb: 2 }}
        />
        {cashierError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Cajero no encontrado.
          </Alert>
        )}
        {cashierData && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Cajero: {cashierData.nombre} {cashierData.apellido}
          </Alert>
        )}
      </Box>

      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel id="payment-method-label">Método de Pago</InputLabel>
        <Select
          labelId="payment-method-label"
          value={paymentMethod}
          onChange={handlePaymentMethodChange}
          label="Método de Pago"
        >
          <MenuItem value="Tarjeta Crédito">Tarjeta de Crédito</MenuItem>
          <MenuItem value="Tarjeta Débito">Tarjeta de Débito</MenuItem>
          <MenuItem value="Efectivo">Efectivo</MenuItem>
          <MenuItem value="Transferencia">Transferencia</MenuItem>
        </Select>
      </FormControl>

      <Box sx={{ mt: 4 }}>
        <Typography variant="body1">
          Subtotal: ${subtotal.toFixed(2)}
        </Typography>
        <Typography variant="body1">
          Descuento: {descuento}% (${((subtotal * descuento) / 100).toFixed(2)})
        </Typography>
        <Typography variant="h6" sx={{ mt: 1 }}>
          Total a pagar: ${totalFinal.toFixed(2)}
        </Typography>
      </Box>

      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}

      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmitPayment}
          disabled={!clientData || !cashierData || !paymentMethod}
        >
          Proceder al Pago
        </Button>
      </Box>
    </Box>
  );
};

export default Payment;
