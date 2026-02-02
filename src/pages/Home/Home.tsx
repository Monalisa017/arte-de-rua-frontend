import { Container, Typography, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import { carouselHomeImages } from "../../services/carouselHome";

export default function Home() {
  // só 10 imagens fake pra dar um visual
  const imagens = Array.from({ length: 10 }).map((_, i) => ({
    id: i,
    url: `https://picsum.photos/800/400?random=${i + 1}`,
    legenda: `Arte de Rua ${i + 1}`,
  }));

  return (
    <Container sx={{ py: 4 }}>
      <Box
        sx={{
          backgroundColor: "primary.main",
          color: "secondary.main",
          py: 1,
          px: 1,
          borderRadius: 2,
          mb: 2,
        }}
      >

        <Typography
          variant="h5"
          align="center"
          sx={{ fontWeight: "bold", mb: 2 }}
        >
          Bem-vindo(a) ao Arte de Rua Na Minha Escola
        </Typography>

      <Typography variant="body2" align="center" sx={{ mb: 4 }}>
        Aqui é onde mostramos arte de rua, grafite, break, DJ e MC — tudo nas escolas.
      </Typography>

      </Box>
      
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
        spaceBetween={24}
        slidesPerView={1}
      >
        {carouselHomeImages.map((img) => (
          <SwiperSlide key={img.id}>
            <Box
              sx={{
                position: "relative",
                borderRadius: "12px",
                overflow: "hidden",
                width: "100%",
                height: {
                  xs: 300,
                  sm: 400,
                  md: 500,
                },
              }}
            >
              {/* fundo borrado */}
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `url(${img.srcJPG})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter: "blur(18px)",
                  transform: "scale(1.1)",
                  opacity: 0.4,
                }}
              />

              {/* imagem principal */}
              <Box
                sx={{
                  position: "relative",
                  zIndex: 1,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={img.srcJPG}
                  alt={img.alt}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src.includes(".JPG")) {
                      target.src = img.srcjpg;
                    }
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </Box>

              {/* legenda */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 16,
                  left: "50%",
                  transform: "translateX(-50%)",
                  backgroundColor: "rgba(0,0,0,0.6)",
                  color: "#fff",
                  px: 2,
                  py: 1,
                  borderRadius: "8px",
                  fontSize: "0.9rem",
                  textAlign: "center",
                  zIndex: 2,
                }}
              >
                {img.alt}
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Container>
  );
}
