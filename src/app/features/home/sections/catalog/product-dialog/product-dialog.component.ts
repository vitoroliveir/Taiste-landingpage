import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  input,
  output,
  viewChild,
} from '@angular/core';
import { whatsappProductLink, whatsappLink } from '../../../../../core/config/site.config';
import { ButtonComponent } from '../../../../../shared/components/button/button.component';
import { ImageSliderComponent } from '../../../../../shared/components/image-slider/image-slider.component';
import { Product } from '../product.model';

/** Painel (dialog nativo) com os ingredientes do produto. Abre quando `product` é definido. */
@Component({
  selector: 'app-product-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonComponent, ImageSliderComponent, DecimalPipe],
  templateUrl: './product-dialog.component.html',
  styleUrl: './product-dialog.component.scss',
})
export class ProductDialogComponent {
  readonly product = input<Product | null>(null);
  readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly orderLink = computed(() => {
    const title = this.product()?.title;
    return title ? whatsappProductLink(title) : whatsappLink();
  });

  constructor() {
    effect(() => {
      const el = this.dialog().nativeElement;
      if (this.product()) {
        if (!el.open) el.showModal();
      } else if (el.open) {
        el.close();
      }
    });
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** Clique fora do conteúdo (no fundo escurecido) fecha o painel. */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
