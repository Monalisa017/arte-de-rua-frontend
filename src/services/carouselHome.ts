const TOTAL_IMAGES = 52;

export const carouselHomeImages = Array.from(
  { length: TOTAL_IMAGES },
  (_, index) => {
    const numero = index + 1;

    return {
      id: `arte-${numero}`,
      // tenta JPG primeiro, depois jpg
      srcJPG: `/assets/ArteRua/FOTOS/${numero}.JPG`,
      srcjpg: `/assets/ArteRua/FOTOS/${numero}.jpg`,
      alt: `Arte de rua na escola – imagem ${numero}`,
    };
  },
);
