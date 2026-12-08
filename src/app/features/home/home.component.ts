import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AboutComponent } from './sections/about/about.component';
import { CatalogComponent } from './sections/catalog/catalog.component';
import { HeroComponent } from './sections/hero/hero.component';
import { HowToOrderComponent } from './sections/how-to-order/how-to-order.component';
import { OccasionCtaComponent } from './sections/occasion-cta/occasion-cta.component';
import { TestimonialsComponent } from './sections/testimonials/testimonials.component';

/** Página única: as seções aparecem na ordem do design. */
@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeroComponent,
    CatalogComponent,
    HowToOrderComponent,
    OccasionCtaComponent,
    TestimonialsComponent,
    AboutComponent,
  ],
  template: `
    <app-hero />
    <app-catalog />
    <app-how-to-order />
    <app-occasion-cta />
    <app-testimonials />
    <app-about />
  `,
})
export class HomeComponent {}
