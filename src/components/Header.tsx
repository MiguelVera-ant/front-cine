import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Badge,
} from "@mui/material";
import { Movie, ShoppingCart, AccountCircle } from "@mui/icons-material";
import Link from "next/link";

const Header = () => {
  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: "background.paper",
        color: "text.primary",
        boxShadow: "none",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Link href="/" passHref>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              cursor: "pointer",
            }}
          >
            <Movie color="primary" sx={{ fontSize: 40 }} />
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: 700,
                background: "linear-gradient(45deg, #3f51b5 30%, #f50057 90%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Filmósfera
            </Typography>
          </Box>
        </Link>

        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
          <Link href="/" passHref>
            <Button color="inherit">Cartelera</Button>
          </Link>
          <Link href="/news" passHref>
            <Button color="inherit">Próximamente</Button>
          </Link>
          <Link href="/clients" passHref>
            <Button color="inherit">Clientes</Button>
          </Link>
          <Link href="/snacks" passHref>
            <Button color="inherit">Confitería</Button>
          </Link>
          <Link href="/employees" passHref>
            <Button color="inherit">Empleados</Button>
          </Link>
          <Link href="/informs" passHref>
            <Button color="inherit">Informes</Button>
          </Link>
        </Box>
        <Box>
          <IconButton color="inherit" component={Link} href="/cart">
            <ShoppingCart />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
