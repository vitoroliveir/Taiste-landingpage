import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ImageSlide } from '../image-slider/image-slide.model';

/** Colagem de 2 fotos sobrepostas, levemente inclinadas e presas com fita adesiva. */
@Component({
  selector: 'app-photo-collage',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './photo-collage.component.html',
  styleUrl: './photo-collage.component.scss',
})
export class PhotoCollageComponent {
  readonly photos = input.required<ImageSlide[]>();
}
