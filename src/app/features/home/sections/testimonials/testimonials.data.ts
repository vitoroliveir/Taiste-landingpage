export interface Testimonial {
  /** Nome inventado para preservar a identidade de quem enviou o comentário. */
  name: string;
  text: string;
  product: string;
}

/** Comentários transcritos das imagens enviadas; os nomes são fictícios. */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Ana',
    text: 'Vocês estão de parabéns! O brownie é perfeito.',
    product: 'Brownie',
  },
  {
    name: 'Beatriz',
    text: 'Eu duvido que seja vegano, porque nada vegano ficaria tão bom assim. Sensacional! Nota 10 mesmo.',
    product: 'Doces veganos',
  },
  {
    name: 'Clara',
    text: 'Tata, que delícia! Muito, muito gostoso mesmo. Amei!',
    product: 'Doce Taiste',
  },
  {
    name: 'Daniela',
    text: 'Parabéns! O brownie é de comer rezando!',
    product: 'Brownie',
  },
  {
    name: 'Elisa',
    text: 'Tudo que vocês fazem é maravilhoso! Amo a identidade visual e as embalagens. Acho tudo impecável. Parabéns!',
    product: 'Produtos e embalagens',
  },
  {
    name: 'Fernanda',
    text: 'Cookies divinos e Nutella maravilhosa!!! Parabéns, querida! Seus produtos são mesmo de primeira!',
    product: 'Cookies e creme de avelã',
  },
  {
    name: 'Gabriela',
    text: 'É muito bom! De verdade, é maravilhoso. Melhor chocotone!',
    product: 'Chocotone',
  },
];
