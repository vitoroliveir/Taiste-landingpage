import { ChangeDetectionStrategy, Component } from '@angular/core';
import { whatsappLink } from '../../../../core/config/site.config';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { ImageSliderComponent } from '../../../../shared/components/image-slider/image-slider.component';
import { HERO_SLIDES } from './hero.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonComponent, ImageSliderComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  protected readonly slides = HERO_SLIDES;
  protected readonly orderLink = whatsappLink();
}
