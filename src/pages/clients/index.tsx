import { Container, Typography, Grid, Button } from "@mui/material";
import ClienteCard from "@/components/ClientCard";
import { clients } from "@/utils/client-data";
import Link from "next/link";

export default function ClientesPage() {
  return (
    <Container sx={{ color: "white", py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Clientes
      </Typography>
      <Link href="/clients/new">
        <Button variant="contained" sx={{ mb: 3, backgroundColor: '#f50057' }}>
          Registrar nuevo cliente
        </Button>
      </Link>
      <Grid container spacing={3}>
        {clients.map((client) => (
          <Grid spacing={2} key={client.id}>
            <ClienteCard cliente={client} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
