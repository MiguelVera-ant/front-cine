"use client";
import { Card, CardActionArea, CardContent, Typography } from "@mui/material";
import Link from "next/link";
import { Empleado } from "@/types/empleado";

export default function EmpleadoCard({ empleado }: { empleado: Empleado }) {
  return (
    <Link href={`/employees/${empleado.documento}`}>
      <Card sx={{ bgcolor: "#3f51b5" }}>
        <CardActionArea>
          <CardContent>
            <Typography variant="h6" color="white">
              {empleado.nombre} {empleado.apellido} ({empleado.cargo})
            </Typography>
            <Typography variant="body2" color="white">
              {empleado.telefono} - {empleado.email}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </Link>
  );
}
