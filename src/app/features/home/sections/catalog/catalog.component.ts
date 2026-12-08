import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { whatsappProductLink } from '../../../../core/config/site.config';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { ImageSliderComponent } from '../../../../shared/components/image-slider/image-slider.component';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { Product } from './product.model';
import { ProductDialogComponent } from './product-dialog/product-dialog.component';
import { PRODUCTS } from './products.data';

@Component({
  selector: 'app-catalog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent, ButtonComponent, ImageSliderComponent, ProductDialogComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
})
export class CatalogComponent {
  protected readonly products = PRODUCTS;
  protected readonly orderLink = whatsappProductLink;
  /** Produto com o painel de ingredientes aberto (null = fechado). */
  protected readonly selected = signal<Product | null>(null);
}
