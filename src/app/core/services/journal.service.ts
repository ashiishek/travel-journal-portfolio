import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { JournalEntry } from '../models/journal-entry.model';
import { JOURNAL_ENTRIES } from '../../data/journal-entries';

@Injectable({
  providedIn: 'root'
})
export class JournalService {

  constructor() { }

  getJournalEntries(): Observable<JournalEntry[]> {
    return of(JOURNAL_ENTRIES);
  }

  getJournalEntryBySlug(slug: string): Observable<JournalEntry | undefined> {
    const entry = JOURNAL_ENTRIES.find(entry => entry.slug === slug);
    return of(entry);
  }
}
