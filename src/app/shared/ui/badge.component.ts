import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

/**
 * Reusable badge component for displaying tags and labels.
 * Supports different variants and can be used throughout the application.
 */
@Component({
  selector: 'app-badge',
  template: `<span class="badge" [ngClass]="variant">{{ label }}</span>`,
  styles: [`
    .badge {
      display: inline-block;
      padding: 0.35rem 0.75rem;
      border-radius: 12px;
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      transition: all 0.3s ease;
      cursor: default;
      user-select: none;
    }

    .badge.primary {
      background: var(--accent-primary);
      color: var(--text-on-accent);
    }

    .badge.secondary {
      background: var(--bg-tertiary);
      color: var(--text-primary);
      border: 1px solid var(--border-color);
    }

    .badge.outline {
      background: transparent;
      color: var(--accent-primary);
      border: 1.5px solid var(--accent-primary);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BadgeComponent {
  @Input() label: string = '';
  @Input() variant: 'primary' | 'secondary' | 'outline' = 'secondary';
}
