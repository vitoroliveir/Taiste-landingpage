import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { ImageSlide } from './image-slide.model';

const SLIDE_INTERVAL_MS = 4500;

/** Alterna automaticamente entre as imagens (fade). Com 1 imagem fica fixa, sem indicadores. */
@Component({
  selector: 'app-image-slider',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-slider.component.html',
  styleUrl: './image-slider.component.scss',
})
export class ImageSliderComponent {
  readonly slides = input.required<ImageSlide[]>();
  protected readonly current = signal(0);

  constructor() {
    interval(SLIDE_INTERVAL_MS)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.go(this.current() + 1));
  }

  protected go(index: number): void {
    const total = this.slides().length;
    if (total > 1) this.current.set(index % total);
  }
}
