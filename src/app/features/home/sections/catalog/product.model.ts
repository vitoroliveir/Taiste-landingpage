import { ImageSlide } from '../../../../shared/components/image-slider/image-slide.model';

export interface Product {
  /** Texto pequeno acima do nome (ex.: "Clássico da casa") */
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
