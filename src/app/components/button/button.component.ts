import { Component, Input } from '@angular/core';

export type ButtonScheme =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'light'
  | 'primary-outline'
  | 'secondary-outline'
  | 'accent-outline';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  standalone: true
})
export class ButtonComponent {
  @Input() text: string = 'Click me';
  @Input() scheme: ButtonScheme = 'primary';

  get className(): string {
    return `btn btn--${this.scheme}`;
  }
}
