import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { Link } from "react-router-dom";
//import Logo from "../assets/logo.png";

const Logo = "https://via.placeholder.com/150x50/6A0DAD/FFD700?text=Arte+de+Rua";

export default function Header() { 
  return (
    <AppBar position="static" color="primary" elevation={3}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <img src={Logo} alt="Arte de Rua na Minha Escola" height="50" />
          <Typography variant="h6" sx={{ fontFamily: "Bebas Neue" }}>
            Arte de Rua na Minha Escola
          </Typography>
        </Box>
        <Box>
          <Button color="secondary" component={Link} to="/">Home</Button>
          <Button color="secondary" component={Link} to="/documentario">Documentário</Button>
          <Button color="secondary" component={Link} to="/sobre">Sobre</Button>
          <Button color="secondary" component={Link} to="/contato">Contato</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
