import { Box, Typography } from "@mui/material";

export default function Sobre() {
  return (
    <Box p={4}>
      <Typography variant="h3" gutterBottom>
        Sobre o Projeto
      </Typography>
      <Typography variant="body1">
        O projeto Arte de Rua nasceu para aproximar jovens da cultura urbana e da
        expressão artística, através de workshops e apresentações em escolas.
      </Typography>
    </Box>
  );
}
