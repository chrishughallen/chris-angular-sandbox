import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type HeadingColor = 'default' | 'primary' | 'muted' | 'inherit';

@Component({
  selector: 'app-heading',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './heading.component.html',
  styleUrl: './heading.component.scss',
})
export class HeadingComponent {
  @Input('as') tag: HeadingTag = 'h2';
  @Input() color: HeadingColor = 'default';

  /**
   * Optional convenience for simple headings.
   * If omitted, the component renders projected content.
   */
  @Input() text?: string;
}

