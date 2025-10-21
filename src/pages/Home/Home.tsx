import { Container, Typography } from "@mui/material";

export default function Home() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h1">Bem-vindo ao Projeto</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        Aqui é onde mostramos arte de rua, grafite, break, dj, mc — tudo nas escolas.
      </Typography>
    </Container>
  );
}
