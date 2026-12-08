export interface ImageSlide {
  src: string;
  alt: string;
  /** Parte da foto que fica visível quando ela é cortada (CSS object-position). Ex.: '50% 40%' */
  position?: string;
}
