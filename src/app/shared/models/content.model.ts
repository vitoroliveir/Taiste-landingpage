export interface Product {
  label: string;
  title: string;
  description: string;
  /** Imagens que alternam no card e no painel (1 imagem = fixa) */
  images: ImageSlide[];
  /** Selos curtos exibidos no painel (ex.: "100% vegetal") */
  tags: string[];
  /** Lista de ingredientes, do principal ao menor */
  ingredients: string[];
  /** Aviso de alergênicos exibido no painel */
  allergens: string;
}
export interface Step {
  number: string;
  title: string;
  description: string;
}
export interface Testimonial {
  name: string;
  text: string;
  product: string;
}
export interface ImageSlide {
  src: string;
  alt: string;
  /** Parte da foto que fica visível quando ela é cortada (CSS object-position). Ex.: '50% 40%' */
  position?: string;
  /** 'contain' mostra a foto inteira (com fundo desfocado); padrão 'cover' preenche e corta */
  fit?: 'cover' | 'contain';
}
