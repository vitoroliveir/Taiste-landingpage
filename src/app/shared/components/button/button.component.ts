import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IconComponent, IconName } from '../icon/icon.component';

export type ButtonVariant = 'primary' | 'outline' | 'light' | 'ghost' | 'link';

/** Botão em forma de link. Links externos (http...) abrem em nova aba. */
@Component({
  selector: 'app-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  readonly label = input.required<string>();
  readonly href = input('#');
  readonly variant = input<ButtonVariant>('primary');
  readonly icon = input<IconName>();

  protected readonly external = computed(() => this.href().startsWith('http'));
}
