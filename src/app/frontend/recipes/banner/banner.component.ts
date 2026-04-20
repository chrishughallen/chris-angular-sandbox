import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ButtonComponent } from '../../../components/button/button.component';
import { HeadingComponent, HeadingTag } from '../../../components/heading/heading.component';
import { ButtonScheme } from '../../../components/button/button.component';

export type BannerScheme = 'primary' | 'secondary' | 'accent';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule, HeadingComponent, ButtonComponent],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.scss',
})
export class BannerComponent {
  @Input() scheme: BannerScheme = 'primary';
  @Input() headingAs: HeadingTag = 'h2';
  @Input() heading: string = 'WINTER PROMO';
  @Input() message: string = 'Right now you can save 20%';
  @Input() ctaText: string = 'CLICK HERE';

  get bannerClass(): string {
    return `banner banner--${this.scheme}`;
  }

  get buttonScheme(): ButtonScheme {
    return 'light';
  }
}

