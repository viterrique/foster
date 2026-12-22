type AboutInspiration = {
  name: string;
  caption: string;
  image: {
    src: string;
    alt: string;
  };
};

export const aboutInspirations = [
  {
    name: "Cocota",
    caption: "As primeiras lembranças.",
    image: {
      src: "/images/about/inspirations/cocota.webp",
      alt: "Representação ilustrativa de Cocota, uma papagaia verde sobre um galho.",
    },
  },
  {
    name: "Bibi",
    caption: "Um pequeno latido, uma grande mudança.",
    image: {
      src: "/images/about/inspirations/bibi.webp",
      alt: "Representação ilustrativa de Bibi, uma cachorrinha de pelagem caramelo e branca.",
    },
  },
  {
    name: "Zara",
    caption: "A alegria que inspirou um sonho.",
    image: {
      src: "/images/about/inspirations/zara.webp",
      alt: "Representação ilustrativa de Zara, uma cachorra com traços de pastor-alemão em posição de brincadeira.",
    },
  },
  {
    name: "Gata",
    caption: "A guardiã da rotina.",
    image: {
      src: "/images/about/inspirations/gata.webp",
      alt: "Representação ilustrativa de Gata, uma gata de pelagem mesclada sentada em um ambiente ensolarado.",
    },
  },
] as const satisfies readonly AboutInspiration[];
