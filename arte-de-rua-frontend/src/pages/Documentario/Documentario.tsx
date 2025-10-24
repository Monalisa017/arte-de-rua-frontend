import { Box, Typography } from "@mui/material";

export default function Documentario() {
  return (
    <Box p={4}>
      <Typography variant="h3" gutterBottom>
        Documentário Arte de Rua
      </Typography>
      <Typography variant="body1">
        Aqui vamos contar a história do projeto Arte de Rua, mostrando DJs, MCs,
        grafiteiros e breakers que levaram arte e cultura para as escolas.
      </Typography>
    </Box>
  );
}
