import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';

/**
 * Reusable button component with multiple variants and sizes.
 * Supports different states and accessibility features.
 */
@Component({
  selector: 'app-button',
  template: `
    <button 
      class="btn" 
      [ngClass]="['btn-' + variant, 'btn-' + size]"
      [disabled]="disabled"
      (click)="handleClick()"
      [type]="type">
      {{ label }}
    </button>
  `,
  styles: [`
    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      outline: none;
      letter-spacing: 0.02em;
      text-transform: uppercase;

      &:focus-visible {
        outline: 2px solid var(--accent-primary);
        outline-offset: 2px;
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }

    .btn-primary {
      background: var(--accent-primary);
      color: var(--text-on-accent);

      &:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }
    }

    .btn-secondary {
      background: var(--bg-secondary);
      color: var(--text-primary);
      border: 2px solid var(--border-color);

      &:hover:not(:disabled) {
        border-color: var(--accent-primary);
        color: var(--accent-primary);
      }
    }

    .btn-outline {
      background: transparent;
      color: var(--accent-primary);
      border: 2px solid var(--accent-primary);

      &:hover:not(:disabled) {
        background: var(--accent-primary);
        color: var(--text-on-accent);
      }
    }

    .btn-small {
      padding: 0.5rem 1rem;
      font-size: 0.9rem;
    }

    .btn-large {
      padding: 1rem 2rem;
      font-size: 1.1rem;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ButtonComponent {
  @Input() label: string = 'Button';
  @Input() variant: 'primary' | 'secondary' | 'outline' = 'primary';
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Input() disabled: boolean = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Output() clicked = new EventEmitter<void>();

  handleClick(): void {
    this.clicked.emit();
  }
}
