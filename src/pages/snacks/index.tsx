import { useEffect, useState } from "react";
import SnackList from "../../components/SnackList";
import { Box, Typography, CircularProgress } from "@mui/material";
import { getSnacks } from "../../utils/data";
import { Snack } from "../../types/snack";

const SnacksPage = () => {
  const [snacks, setSnacks] = useState<Snack[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchSnacks = async () => {
      try {
        const data = await getSnacks();
        setSnacks(data);
        setLoading(false);
      } catch (err) {
        setError("Hubo un error al cargar los snacks.");
        setLoading(false);
      }
    };

    fetchSnacks();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h5" color="error">
          {error}
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Snacks
      </Typography>
      <SnackList snacks={snacks} />
    </Box>
  );
};

export default SnacksPage;
