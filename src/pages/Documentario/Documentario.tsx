import { Container, Box, Typography } from "@mui/material";

export default function Documentario() {
  return (
    <Container sx={{ py: 4 }}>
      {/* BOX PADRÃO (igual Home e Sobre) */}
      <Box
        sx={{
          backgroundColor: "primary.main",
          color: "secondary.main",
          py: 1,
          px: 1,
          borderRadius: 2,
          mb: 3,
        }}
      >
        <Typography
          variant="h5"
          align="center"
          sx={{ fontWeight: "bold", mb: 2 }}
        >
          Documentário Arte de Rua 
        </Typography>

        <Typography variant="body1" align="center">
          Histórias, vivências e registros da cultura urbana dentro das escolas.
          <strong>Arte de Rua na Minha Escola</strong>,
          levando arte, cultura e
          pertencimento para os espaços educativos.        </Typography>
      </Box>

      {/* VÍDEO */}
      <Box
        sx={{
          width: "100%",
          borderRadius: 2,
          overflow: "hidden",
          boxShadow: 3,
        }}
      >
        <video
          controls
          preload="metadata"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        >
          <source src="/assets/video1.mp4" type="video/mp4" />
          Seu navegador não suporta a reprodução de vídeos.
        </video>
      </Box>
    </Container>
  );
}
