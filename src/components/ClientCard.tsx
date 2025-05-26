"use client";
import { Card, CardActionArea, CardContent, Typography } from "@mui/material";
import Link from "next/link";
import { Client } from "@/types/client";

export default function ClienteCard({ cliente }: { cliente: Client }) {
  return (
    <Link href={`/clients/${cliente.id}`}>
      <Card sx={{ bgcolor: "#3f51b5" }}>
        <CardActionArea>
          <CardContent>
            <Typography variant="h6" color="white">
              {cliente.nombre}
            </Typography>
            <Typography variant="body2" color="white">
              {cliente.email}
            </Typography>
            <Typography variant="body2" color="white">
              {cliente.telefono} - {cliente.ciudad}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </Link>
  );
}
