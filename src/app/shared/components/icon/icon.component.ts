import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName = 'whatsapp' | 'instagram';

/** Ícones em SVG que usam a cor do texto (currentColor) e o tamanho da fonte. */
@Component({
  selector: 'app-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      @switch (name()) {
        @case ('instagram') {
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
        }
        @case ('whatsapp') {
          <path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21z" />
          <path
            d="M9 8.6c.3 2.3 2.8 4.9 5.3 5.5l1.4-1.4-2-1-.9.8c-.9-.4-1.9-1.4-2.3-2.3l.8-.9-1-2-1.3 1.3z"
          />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      width: 1.25em;
      height: 1.25em;
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
}
