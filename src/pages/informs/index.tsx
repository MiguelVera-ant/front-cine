import React from "react";
import { Typography, Box, Grid } from "@mui/material";
import CardIndicator from "@/components/CardIndicator";
import { Fastfood } from "@mui/icons-material";
import PeopleIcon from "@mui/icons-material/People";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { topClientesType, topClients, topSnacks } from "@/utils/data";
import { topSnacksType } from "@/utils/data";

const InformsPage: React.FC = () => {
  const [snacks, setSnacks] = React.useState<topSnacksType[]>([]);
  const [clients, setClients] = React.useState<topClientesType[]>([]);

  React.useEffect(() => {
    const fetchData = async () => {
      const result = await topSnacks();
      setSnacks(result);
    };
    fetchData();
  }, []);

  React.useEffect(() => {
    const fetchClients = async () => {
      const result = await topClients();
      setClients(result);
    };
    fetchClients();
  }, []);

  return (
    <Box p={4}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Panel de Informes
      </Typography>

      <Grid container spacing={2}>
        <Grid size={6}>
          <CardIndicator
            title="Top de Snacks"
            indicator={
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {snacks
                  .toSorted((a, b) => b.total_vendidos - a.total_vendidos)
                  .map((snack) => (
                    <li key={snack.nombre}>
                      {snack.nombre} ({snack.total_vendidos})
                    </li>
                  ))}
              </ul>
            }
            icon={Fastfood}
          />
        </Grid>
        <Grid size={6}>
          <CardIndicator
            title="Top de Snacks"
            indicator={
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {clients
                  .toSorted((a, b) => b.total_gastado - a.total_gastado)
                  .map((client) => (
                    <li key={client.nombre}>
                      {client.nombre} {client.apellido} ({client.total_gastado})
                    </li>
                  ))}
              </ul>
            }
            icon={PeopleIcon}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default InformsPage;
