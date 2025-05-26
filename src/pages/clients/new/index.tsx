"use client";
import { useState } from "react";
import { Container, TextField, Typography, Button, Stack } from "@mui/material";
import { useRouter } from "next/navigation";

export default function NuevoClientePage() {
  const router = useRouter();
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "", ciudad: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí debería enviar a la API o actualizar localmente
    console.log("Cliente registrado:", form);
    router.push("/clients");
  };

  return (
    <Container sx={{ color: "white", py: 4 }}>
      <Typography variant="h5" gutterBottom>
        Registrar Cliente
      </Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField name="nombre" label="Nombre" value={form.nombre} onChange={handleChange} fullWidth required />
          <TextField name="email" label="Correo" value={form.email} onChange={handleChange} fullWidth required />
          <TextField name="telefono" label="Teléfono" value={form.telefono} onChange={handleChange} fullWidth required />
          <TextField name="ciudad" label="Ciudad" value={form.ciudad} onChange={handleChange} fullWidth required />
          <Button type="submit" variant="contained">
            Guardar
          </Button>
        </Stack>
      </form>
    </Container>
  );
}
