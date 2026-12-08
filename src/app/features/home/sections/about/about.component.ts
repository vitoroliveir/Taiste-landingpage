import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { PhotoCollageComponent } from '../../../../shared/components/photo-collage/photo-collage.component';
import { ABOUT_PHOTOS } from './about.data';

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonComponent, PhotoCollageComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly photos = ABOUT_PHOTOS;
}
