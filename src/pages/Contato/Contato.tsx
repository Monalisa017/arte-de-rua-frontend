import { Box, Typography, TextField, Button, Stack } from "@mui/material";

export default function Contato() {
  return (
    <Box p={4}>
      <Typography variant="h3" gutterBottom>
        Contato
      </Typography>
      <Typography variant="body1" gutterBottom>
        Entre em contato conosco para saber mais ou participar do projeto.
      </Typography>
      <Stack spacing={2} maxWidth={400} mt={2}>
        <TextField label="Nome" fullWidth />
        <TextField label="Email" type="email" fullWidth />
        <TextField label="Mensagem" multiline rows={4} fullWidth />
        <Button variant="contained" color="secondary">
          Enviar
        </Button>
      </Stack>
    </Box>
  );
}
