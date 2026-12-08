import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NAV_LINKS, SITE, whatsappLink } from '../../core/config/site.config';
import { IconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly links = NAV_LINKS;
  protected readonly site = { ...SITE, whatsapp: whatsappLink() };
  protected readonly year = new Date().getFullYear();
}
