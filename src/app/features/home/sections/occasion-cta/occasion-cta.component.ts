import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE, whatsappOccasionLink } from '../../../../core/config/site.config';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-occasion-cta',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonComponent],
  templateUrl: './occasion-cta.component.html',
  styleUrl: './occasion-cta.component.scss',
})
export class OccasionCtaComponent {
  protected readonly whatsapp = whatsappOccasionLink();
  protected readonly instagram = SITE.instagram;
}
