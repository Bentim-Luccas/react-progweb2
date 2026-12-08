// Catálogo local de aulas consumido pelo frontend a partir de uma lista de categorias.

// O ID da categoria também é usado na navegação. Cada aula tem seu próprio ID e um videoId para a miniatura e o player.
export const categories = [
  {
    id: "frontend",
    title: "Desenvolvimento Frontend",
    courses: [
      {
        id: 1,
        title: "Introdução ao React",
        description: "Aprenda os fundamentos do React.",
        videoId: "Tn6-PIqc4UM"
      },
      {
        id: 2,
        title: "JavaScript Moderno",
        description: "Conheça os conceitos de JavaScript.",
        videoId: "W6NZfCO5SIk"
      }
    ]
  },
  {
    id: "backend",
    title: "Desenvolvimento Backend",
    courses: [
      {
        id: 3,
        title: "Node.js para Iniciantes",
        description: "Introdução ao Node.js.",
        videoId: "TlB_eWDSMt4"
      },
      {
        id: 4,
        title: "APIs com Node.js",
        description: "Desenvolvimento de APIs.",
        videoId: "Oe421EPjeBE"
      }
    ]
  },
  {
    id: "banco-de-dados",
    title: "Banco de Dados",
    courses: [
      {
        id: 5,
        title: "Introdução ao SQL",
        description: "Conceitos básicos de SQL.",
        videoId: "HXV3zeQKqGY"
      },
      {
        id: 6,
        title: "PostgreSQL",
        description: "Introdução ao PostgreSQL.",
        videoId: "qw--VYLpxG4"
      },
      {
        id: 7,
        title: "MongoDB",
        description: "Conheça os bancos NoSQL.",
        videoId: "ofme2o29ngU"
      }
    ]
  }
];
