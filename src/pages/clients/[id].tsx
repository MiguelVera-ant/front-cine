import { useRouter } from "next/router";
import { SelectChangeEvent } from "@mui/material";
import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  TextField,
  Grid,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import ArrowBack from "@mui/icons-material/ArrowBack";
import { getClient, editClient, fetchTipoCliente } from "@/utils/data";
import { Persona, Client, TipoCliente } from "@/types/persona";

const ClienteDetalle: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const [cliente, setCliente] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<Partial<Client>>({});
  const [saving, setSaving] = useState(false);
  const [tiposCliente, setTiposCliente] = useState<TipoCliente[]>([]);

  useEffect(() => {
    if (!router.isReady || !id) return;

    const clientId =
      typeof id === "string" ? id : Array.isArray(id) ? id[0] : "";

    async function fetchCliente() {
      const data = await getClient(clientId);
      setCliente(data);
      if (data) setFormData(data);
      setLoading(false);
    }

    fetchCliente();
  }, [router.isReady, id]);

  useEffect(() => {
    async function fetchTiposCliente() {
      const tipos = await fetchTipoCliente();
      setTiposCliente(tipos);
    }

    fetchTiposCliente();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "descuento_personalizado" ? parseFloat(value) : value,
    }));
  };

  const handleSelectChange = (e: SelectChangeEvent<number | string>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    console.log(formData);

    if (
      !formData.nombre ||
      !formData.apellido ||
      !formData.documento ||
      !formData.email ||
      !formData.telefono ||
      !formData.fecha_nacimiento ||
      !formData.id_tipo_cliente ||
      !formData.id_persona
    ) {
      alert("Por favor, complete todos los campos obligatorios");
      return;
    }

    try {
      setSaving(true);

      await editClient({
        id_persona: cliente?.id_persona ?? formData.id_persona,
        nombre: formData.nombre ?? "",
        apellido: formData.apellido ?? "",
        documento: formData.documento ?? "",
        email: formData.email ?? "",
        telefono: formData.telefono ?? "",
        fecha_nacimiento: formData.fecha_nacimiento ?? "",
        id_tipo_cliente: formData.id_tipo_cliente,
        descuento_personalizado: formData.descuento_personalizado ?? 0.0,
        observaciones_personalizadas:
          formData.observaciones_personalizadas ?? "",
      });

      alert("Cliente actualizado con éxito");
    } catch (e) {
      alert("Error actualizando cliente");
    } finally {
      setSaving(false);
    }
  };

  if (!router.isReady || loading) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h6">Cargando cliente...</Typography>
      </Box>
    );
  }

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
    <Container sx={{ backgroundColor: "#f0f0f0", py: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.push("/clients")}
        sx={{ mb: 2 }}
      >
        Volver
      </Button>
      <Typography variant="h4" gutterBottom>
        Editar Cliente
      </Typography>

      <Box component="form" noValidate autoComplete="off">
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              name="nombre"
              label="Nombre"
              fullWidth
              value={formData.nombre || ""}
              onChange={handleChange}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              name="apellido"
              label="Apellido"
              fullWidth
              value={formData.apellido || ""}
              onChange={handleChange}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              name="documento"
              label="Documento"
              fullWidth
              value={formData.documento || ""}
              disabled
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              name="email"
              label="Email"
              fullWidth
              value={formData.email || ""}
              onChange={handleChange}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              name="telefono"
              label="Teléfono"
              fullWidth
              value={formData.telefono || ""}
              onChange={handleChange}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              name="fecha_nacimiento"
              label="Fecha de Nacimiento"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={formData.fecha_nacimiento || ""}
              onChange={handleChange}
            />
          </Grid>
          <Grid size={12}>
            <TextField
              name="descuento_personalizado"
              label="Descuento Personalizado (%)"
              type="number"
              fullWidth
              value={formData.descuento_personalizado || ""}
              onChange={handleChange}
            />
          </Grid>
          <Grid size={12}>
            <FormControl fullWidth>
              <InputLabel id="tipo-cliente-label">Tipo de Cliente</InputLabel>
              <Select
                labelId="tipo-cliente-label"
                name="tipo_cliente_id"
                value={formData.id_tipo_cliente || ""}
                onChange={handleSelectChange}
              >
                {tiposCliente.map((tipo) => (
                  <MenuItem
                    key={tipo.id_tipo_cliente}
                    value={tipo.id_tipo_cliente}
                  >
                    {tipo.nombre}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid size={12}>
            <TextField
              name="observaciones_personalizadas"
              label="Observaciones"
              multiline
              rows={3}
              fullWidth
              value={formData.observaciones_personalizadas || ""}
              onChange={handleChange}
            />
          </Grid>
        </Grid>

        <Button
          variant="contained"
          sx={{ mt: 3, backgroundColor: "#1976d2" }}
          onClick={handleSubmit}
          disabled={saving}
        >
          {saving ? "Guardando..." : "Guardar Cambios"}
        </Button>
      </Box>
    </Container>
  );
};

export default ClienteDetalle;
