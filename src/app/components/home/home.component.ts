import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { JournalService } from '../../core/services/journal.service';
import { JournalEntry } from '../../core/models/journal-entry.model';

/**
 * Home page component displaying a hero section and featured journal entry.
 * Provides an entry point to the full journey with a call-to-action.
 */
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit {
  featuredEntry: JournalEntry | null = null;

  constructor(
    private journalService: JournalService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.journalService.getJournalEntries().subscribe(entries => {
      // Display the first entry as featured
      if (entries.length > 0) {
        this.featuredEntry = entries[0];
      }
    });
  }

  onStartJourney(): void {
    this.router.navigate(['/journey']);
  }
}
