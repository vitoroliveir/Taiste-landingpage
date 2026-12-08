import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { TESTIMONIALS } from './testimonials.data';

/** Comentários correndo para o lado em loop (pausa ao passar o mouse ou pelo botão). */
@Component({
  selector: 'app-testimonials',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
})
export class TestimonialsComponent {
  /** Lista repetida 6x: a animação anda 50% e recomeça sem salto visível. */
  protected readonly loop = Array<typeof TESTIMONIALS>(6).fill(TESTIMONIALS).flat();
  protected readonly originalCount = TESTIMONIALS.length;
  protected readonly paused = signal(false);

  protected togglePause(): void {
    this.paused.update((paused) => !paused);
  }
}
