import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Cabeçalho de seção: texto pequeno, título e descrição opcional. */
@Component({
  selector: 'app-section-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './section-header.component.html',
  styleUrl: './section-header.component.scss',
})
export class SectionHeaderComponent {
  readonly title = input.required<string>();
  readonly eyebrow = input('');
  readonly description = input('');
  readonly align = input<'start' | 'center'>('start');
}
