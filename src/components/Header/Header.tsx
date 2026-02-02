import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { Link } from "react-router-dom";
import Logo from "../../../public/assets/Logo.png";

export default function Header() { 
  return (
    <AppBar position="static" color="primary" elevation={3}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <img src={Logo} alt="Arte de Rua na Minha Escola" height="120" />
          <Typography variant="h6" sx={{ fontFamily: "Bebas Neue", fontSize: "50px", color:"secondary.main" }}>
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
