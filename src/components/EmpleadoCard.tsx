"use client";
import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  IconButton,
  Box,
} from "@mui/material";
import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import Link from "next/link";
import { Empleado } from "@/types/empleado";

export default function EmpleadoCard({
  empleado,
  onDelete,
}: {
  empleado: Empleado;
  onDelete?: (documento: string) => void;
}) {
  const [openConfirm, setOpenConfirm] = useState(false);

  const handleOpenConfirm = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setOpenConfirm(true);
  };

  const handleCloseConfirm = () => {
    setOpenConfirm(false);
  };

  const handleConfirmDelete = () => {
    setOpenConfirm(false);
    if (onDelete) {
      onDelete(empleado.documento);
    }
  };

  return (
    <>
      <Card sx={{ bgcolor: "#3f51b5", position: "relative" }}>
        {/* Botón de eliminar */}
        <IconButton
          size="small"
          onClick={handleOpenConfirm}
          sx={{
            color: "white",
            position: "absolute",
            top: 8,
            right: 8,
            zIndex: 1,
          }}
          aria-label="Eliminar empleado"
        >
          <CloseIcon />
        </IconButton>

        {/* Área clickeable que redirige */}
        <Link href={`/employees/${empleado.documento}`} passHref legacyBehavior>
          <CardActionArea component="a">
            <CardContent>
              <Typography variant="h6" color="white">
                {empleado.nombre} {empleado.apellido} ({empleado.cargo})
              </Typography>
              <Typography variant="body2" color="white">
                {empleado.telefono} - {empleado.email}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Link>
      </Card>

      <Dialog open={openConfirm} onClose={handleCloseConfirm}>
        <DialogTitle>¿Eliminar empleado?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Estás seguro de que deseas eliminar al empleado{" "}
            <strong>
              {empleado.nombre} {empleado.apellido}
            </strong>
            ? Esta acción no se puede deshacer.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseConfirm} color="inherit">
            Cancelar
          </Button>
          <Button onClick={handleConfirmDelete} color="error">
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
