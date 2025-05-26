import { Grid, Box, Button } from "@mui/material";
import SnackItem from "./SnackItem";
import { Snack } from "../types/snack";
import { useRouter } from "next/router";

interface SnackListProps {
  snacks: Snack[];
}

const SnackList = ({ snacks }: SnackListProps) => {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/cart");
  };
  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={2}>
        {snacks.map((snack) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={snack.id_snack}>
            <SnackItem snack={snack} />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleContinue}
          sx={{ mt: 2 }}
        >
          Continuar
        </Button>
      </Box>
    </Box>
  );
};

export default SnackList;
