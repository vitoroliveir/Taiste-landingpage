import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { STEPS } from './steps.data';

@Component({
  selector: 'app-how-to-order',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent],
  templateUrl: './how-to-order.component.html',
  styleUrl: './how-to-order.component.scss',
})
export class HowToOrderComponent {
  protected readonly steps = STEPS;
}
