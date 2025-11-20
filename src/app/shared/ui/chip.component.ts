import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

/**
 * Reusable chip component for displaying small, interactive items.
 * Can be used with click handlers for filtering or selection.
 */
@Component({
  selector: 'app-chip',
  template: `
    <button 
      class="chip" 
      [ngClass]="{ active: isActive }"
      (click)="onClick()"
      [attr.aria-pressed]="isActive">
      {{ label }}
    </button>
  `,
  styles: [`
    .chip {
      padding: 0.5rem 1rem;
      border: 1.5px solid var(--border-color);
      border-radius: 20px;
      background: var(--bg-primary);
      color: var(--text-primary);
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      outline: none;

      &:hover {
        border-color: var(--accent-primary);
        background: var(--bg-secondary);
      }

      &:focus-visible {
        outline: 2px solid var(--accent-primary);
        outline-offset: 2px;
      }

      &.active {
        background: var(--accent-primary);
        color: var(--text-on-accent);
        border-color: var(--accent-primary);
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChipComponent {
  @Input() label: string = '';
  @Input() isActive: boolean = false;

  onClick(): void {
    // Event emission can be handled by parent component
    // This is a presentational component
  }
}
