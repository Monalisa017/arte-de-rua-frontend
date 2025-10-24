import { Container, Typography } from "@mui/material";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function Home() {
  // só 10 imagens fake pra dar um visual
  const imagens = Array.from({ length: 10 }).map((_, i) => ({
    id: i,
    url: `https://picsum.photos/800/400?random=${i + 1}`,
    legenda: `Arte de Rua ${i + 1}`,
  }));

  return (
    <Container sx={{ py: 4 }}>
      <Typography
        variant="h3"
        align="center"
        sx={{ fontWeight: "bold", mb: 3 }}
      >
        Bem-vindo ao Projeto
      </Typography>

      <Typography variant="body1" align="center" sx={{ mb: 4 }}>
        Aqui é onde mostramos arte de rua, grafite, break, DJ e MC — tudo nas escolas.
      </Typography>

      <Carousel
        showThumbs={false}
        autoPlay
        infiniteLoop
        showStatus={false}
        interval={3500}
        transitionTime={800}
        emulateTouch
        dynamicHeight={false}
      >
        {imagens.map((img) => (
          <div key={img.id}>
            <img
              src={img.url}
              alt={img.legenda}
              style={{
                borderRadius: "12px",
                maxHeight: "400px",
                objectFit: "cover",
              }}
            />
            <p
              className="legend"
              style={{
                background: "rgba(0, 0, 0, 0.5)",
                borderRadius: "8px",
              }}
            >
              {img.legenda}
            </p>
          </div>
        ))}
      </Carousel>
    </Container>
  );
}
