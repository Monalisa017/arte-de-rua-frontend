import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box 
      sx={{
        backgroundColor: "primary.main",
        color: "white",
        textAlign: "center",
        py: 2,
        mt: 4,
      }}
    >
      <Typography variant="body2">
        © {new Date().getFullYear()} Arte de Rua na Minha Escola — Todos os direitos reservados
      </Typography>
      <Typography variant="caption" sx={{ opacity: 0.7 }}>
        Desenvolvido com ❤️ e cultura
      </Typography>
    </Box>
  );
}
