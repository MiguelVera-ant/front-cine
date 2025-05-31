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
import { createEmpleado, fetchCargos } from "@/utils/data";
import { Empleado, Cargo } from "@/types/empleado";

const EmpleadoDetalles: React.FC = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<Partial<Empleado>>({});
  const [saving, setSaving] = useState(false);
  const [cargos, setCargos] = useState<Cargo[]>([]);

  useEffect(() => {
    async function fetchCargo() {
      const cargos = await fetchCargos();
      setCargos(cargos);
    }

    fetchCargo();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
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
    if (
      !formData.nombre ||
      !formData.apellido ||
      !formData.documento ||
      !formData.email ||
      !formData.telefono ||
      !formData.fecha_nacimiento ||
      !formData.id_cargo ||
      !formData.salario ||
      !formData.horario
    ) {
      alert("Por favor, complete todos los campos obligatorios");
      return;
    }

    try {
      setSaving(true);

      await createEmpleado({
        persona: {
          nombre: formData.nombre ?? "",
          apellido: formData.apellido ?? "",
          documento: formData.documento ?? "",
          email: formData.email ?? "",
          telefono: formData.telefono ?? "",
          fecha_nacimiento: formData.fecha_nacimiento ?? "",
        },
        id_cargo: formData.id_cargo ?? 0,
        salario: formData.salario ?? 0,
        horario: formData.horario ?? "",
        departamento: formData.departamento ?? "",
      });

      alert("Empleado creado con éxito");
    } catch (e) {
      alert("Error creando empleado");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container sx={{ backgroundColor: "#f0f0f0", py: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.push("/employees")}
        sx={{ mb: 2 }}
      >
        Volver
      </Button>
      <Typography variant="h4" gutterBottom>
        Editar Empleado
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
              type="number"
              fullWidth
              value={formData.documento || ""}
              onChange={handleChange}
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
            <FormControl fullWidth>
              <InputLabel id="cargo-label">Cargo</InputLabel>
              <Select
                labelId="cargo-label"
                name="id_cargo"
                value={formData.id_cargo || ""}
                onChange={handleSelectChange}
              >
                {cargos.map((tipo) => (
                  <MenuItem key={tipo.id_cargo} value={tipo.id_cargo}>
                    {tipo.nombre}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid size={12}>
            <TextField
              name="departamento"
              label="Departamento"
              type="text"
              fullWidth
              value={formData.departamento || ""}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              name="salario"
              label="Salario"
              type="number"
              fullWidth
              value={formData.salario || ""}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              name="horario"
              label="Horario"
              type="text"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={formData.horario || ""}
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

export default EmpleadoDetalles;
