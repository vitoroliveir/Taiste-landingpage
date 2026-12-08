import { ImageSlide, Product, Step, Testimonial } from '../../../shared/models/content.model';

export const PRODUCTS: Product[] = [
  {
    label: 'Clássico da casa',
    title: 'Brownie de chocolate',
    description: 'Casquinha crocante, miolo úmido e chocolate meio amargo.',
    images: [
      {
        src: 'assets/images/brownie.jpg',
        position: '50% 50%',
        alt: 'Três brownies de chocolate com cobertura lisa e recheio cremoso aparecendo na lateral',
      },
      {
        src: 'assets/images/brownie-2.jpg',
        position: '50% 40%',
        alt: 'Pilha de brownies de chocolate com recheio cremoso, ao lado de uma tigela de amendoim',
      },
    ],
    tags: ['100% vegetal', 'Sem leite', 'Sem ovos'],
    ingredients: [
      'Chocolate meio amargo',
      'Farinha de trigo',
      'Açúcar mascavo',
      'Óleo de coco',
      'Cacau em pó',
      'Leite vegetal',
      'Fermento químico',
      'Sal marinho',
    ],
    allergens: 'Contém glúten. Pode conter traços de soja e oleaginosas.',
  },
];
export const STEPS: Step[] = [
  {
    number: '01',
    title: 'Escolha os doces',
    description: 'Veja o cardápio e escolha o que vai levar para a mesa.',
  },
  {
    number: '02',
    title: 'Conte sobre a ocasião',
    description: 'Informe a data, a quantidade e o endereço de entrega.',
  },
  {
    number: '03',
    title: 'Combine os detalhes',
    description: 'Confirmamos valores e prazos e você faz o pagamento.',
  },
];
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Marina S.',
    text: 'Levei os brownies para um aniversário e ninguém acreditou que eram veganos.',
    product: 'Brownie de chocolate',
  },
  {
    name: 'Rafael B.',
    text: 'Encomenda simples, entrega no horário e doces muito bem embalados.',
    product: 'Cookie com chocolate',
  },
  {
    name: 'Camila L.',
    text: 'A caixa de doces foi o presente mais elogiado do meu chá de bebê.',
    product: 'Caixa de doces',
  },
];

export const HERO_SLIDES: ImageSlide[] = [
  { src: 'assets/images/brownie.jpg', alt: 'Brownies de chocolate veganos sobre papel manteiga' },
  { src: 'assets/images/brownie-2.jpg', alt: 'Cookies com gotas de chocolate recém-assados' },
];

export const ABOUT_PHOTOS: ImageSlide[] = [
  {
    src: 'assets/images/historia-1.jpg',
    alt: 'Thais sorrindo e abraçando a avó, Tereza',
  },
  {
    src: 'assets/images/historia-2.jpg',
    alt: 'Thais abraçando a avó, Tereza, sentadas à mesa de um restaurante',
  },
];
