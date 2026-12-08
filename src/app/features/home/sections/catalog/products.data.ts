import { Product } from './product.model';

/** Para adicionar um doce, inclua um novo item aqui: o card e o painel aparecem sozinhos. */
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
