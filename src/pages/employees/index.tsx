"use client";

import { useEffect, useState } from "react";
import { Container, Typography, Grid, Button } from "@mui/material";
import Link from "next/link";
import { fetchEmpleados, eliminarEmpleado } from "@/utils/data";
import { Empleado } from "@/types/empleado";
import EmpleadoCard from "@/components/EmpleadoCard";

export default function EmpleadoPage() {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEmpleados() {
      const data = await fetchEmpleados();

      if (!data || data.length === 0) return;

      setEmpleados(data);
      setLoading(false);
    }
    loadEmpleados();
  }, []);

  const confirmEliminar = async (id_persona: number) => {
    try {
      let res = await eliminarEmpleado(id_persona);
      setEmpleados((prev) =>
        prev.filter((emp) => emp.id_persona !== id_persona)
      );
      //alert("Empleado eliminado correctamente");
    } catch (error) {
      console.error("Error al eliminar empleado:", error);
    }
  };

  return (
    <Container sx={{ color: "black", py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Empleados
      </Typography>
      <Link href="/employees/new">
        <Button variant="contained" sx={{ mb: 3, backgroundColor: "#f50057" }}>
          Registrar nuevo empleado
        </Button>
      </Link>

      {loading ? (
        <Typography>Cargando empleados...</Typography>
      ) : (
        <Grid container spacing={3}>
          {empleados.map((empleado) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={empleado.id_persona}>
              <EmpleadoCard
                empleado={empleado}
                onDelete={() => confirmEliminar(empleado.id_persona)}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
