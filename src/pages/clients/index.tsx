"use client";

import { useEffect, useState } from "react";
import { Container, Typography, Grid, Button } from "@mui/material";
import ClienteCard from "@/components/ClientCard";
import Link from "next/link";
import { fetchClientes } from "@/utils/data";
import { Client } from "@/types/client";

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadClientes() {
      const data = await fetchClientes();
      setClientes(data);
      setLoading(false);
    }
    loadClientes();
  }, []);

  return (
    <Container sx={{ color: "black", py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Clientes
      </Typography>
      <Link href="/clients/new">
        <Button variant="contained" sx={{ mb: 3, backgroundColor: "#f50057" }}>
          Registrar nuevo cliente
        </Button>
      </Link>

      {loading ? (
        <Typography>Cargando clientes...</Typography>
      ) : (
        <Grid container spacing={3}>
          {clientes.map((client) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={client.id_persona}>
              <ClienteCard cliente={client} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
