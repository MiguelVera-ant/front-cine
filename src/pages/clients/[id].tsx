import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { clients } from "@/utils/client-data";
import { Container, Typography, Box, Button } from "@mui/material";
import ArrowBack from "@mui/icons-material/ArrowBack";

const ClienteDetalle: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const [cliente, setCliente] = useState<any>(null);

  useEffect(() => {
    if (!router.isReady || !id) return;

    const clientId =
      typeof id === "string"
        ? parseInt(id, 10)
        : Array.isArray(id)
        ? parseInt(id[0], 10)
        : NaN;

    console.log("clientId:", clientId);

    const foundClient = clients.find((c) => c.id === clientId);
    console.log("foundClient:", foundClient);
    setCliente(foundClient);
  }, [router.isReady, id]);

  if (!router.isReady) return null;

  if (!cliente) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Cliente no encontrado
        </Typography>
        <Button
          variant="contained"
          startIcon={<ArrowBack />}
          onClick={() => router.push("/clients")}
          sx={{ mt: 2 }}
        >
          Volver
        </Button>
      </Box>
    );
  }

  return (
    <Container sx={{ color: "black", backgroundColor: "#f0f0f0", py: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.push("/clients")}
        sx={{ mb: 2 }}
      >
        Volver
      </Button>
      <Typography variant="h4" gutterBottom>
        {cliente.nombre}
      </Typography>
      <Typography variant="body1">Email: {cliente.email}</Typography>
      <Typography variant="body1">Teléfono: {cliente.telefono}</Typography>
      <Typography variant="body1">Ciudad: {cliente.ciudad}</Typography>
    </Container>
  );
};

export default ClienteDetalle;
