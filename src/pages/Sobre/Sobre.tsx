import { Container, Box, Typography } from "@mui/material";

export default function Sobre() {
  const oficinas = [
    "Fanzine",
    "Serigrafia",
    "Sticker",
    "Lambe-Lambe",
    "O lúdico e a Pixação",
    "Graffiti",
    "Pocket Show",
    "Batalha de Rima",
    "Colagem",
    "Fotografia",
    "Break",
  ];

  return (
    <Container sx={{ py: 4 }}>
      {/* BOX PADRÃO (igual à Home) */}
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
          Sobre o projeto
        </Typography>
      </Box>

      {/* TEXTO INSTITUCIONAL */}
      <Box sx={{ mb: 4, backgroundColor: "#f5f5f5", p: 3, borderRadius: 2 }}>
        <Typography variant="body1" paragraph>
          O projeto <strong>“Arte de Rua na Minha Escola”</strong> nasceu para aproximar jovens da cultura urbana e da expressão artística, através de workshops e apresentações em escolas, levando oficinas e experiências artísticas para espaços públicos e privados, principalmente escolas localizadas em regiões periféricas do ABC Paulista.
        </Typography>

        <Typography variant="body1" paragraph>
          Construído por educadores, artistas e comunidades escolares, o projeto é voltado para estudantes do ensino fundamental, médio e EJA, mas não só. Buscamos também trocar ideia com professores, gestores, cuidadores e familiares, convidando toda a comunidade do território onde a escola está inserida para colar junto.
        </Typography>

        <Typography variant="body1" paragraph>
          Nosso objetivo é levar o projeto para outros espaços que possuem compromisso com a formação artística e cultural do educando, como Fundação Casa, CRAS, CEUs, SESC, entre outros, apresentando uma pedagogia que une educação formal e arte-educação, valorizando o protagonismo de crianças e adolescentes, com formação técnica, teórica e práticas de socialização, pertencimento e expressão.
        </Typography>

        <Typography variant="body1" paragraph>
          Somos uma equipe formada por educadores, artistas e outras profissionais, majoritariamente mulheres racializadas, mães e pessoas LGBTQIAP+.
        </Typography>

        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", mb: 2 }}
        >
          Oficinas e experiências artísticas
        </Typography>

        {/* LISTA SIMULANDO GRID */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          {oficinas.map((item) => (
            <Box
              key={item}
              sx={{
                width: { xs: "50%", sm: "33.33%", md: "25%" },
              }}
            >
              <Typography variant="body2">• {item}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  );
}
