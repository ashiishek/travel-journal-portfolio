import { Component, Input, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { JournalEntry } from '../../core/models/journal-entry.model';
import { cardAnimations } from '../../animations/card-animations';

/**
 * Reusable journal entry card component.
 * Displays a card with entry metadata, cover image, and tags.
 * Supports card hover animations and click navigation.
 */
@Component({
  selector: 'app-journal-entry',
  templateUrl: './journal-entry.component.html',
  styleUrls: ['./journal-entry.component.scss'],
  animations: [cardAnimations],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class JournalEntryComponent implements OnInit {
  @Input() entry: JournalEntry | null = null;
  cardState: 'rest' | 'hover' = 'rest';

  ngOnInit(): void {
    // Initialization logic if needed
    this.entry = {...this.entry, coverImage: {src: './../../assets/sunset.jpg', alt: 'Paper Texture'} } as JournalEntry;
  }

  onMouseEnter(): void {
    this.cardState = 'hover';
  }

  onMouseLeave(): void {
    this.cardState = 'rest';
  }
}
