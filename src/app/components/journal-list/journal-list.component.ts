import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { JournalService } from '../../core/services/journal.service';
import { JournalEntry } from '../../core/models/journal-entry.model';

/**
 * Journal list component with filtering capabilities.
 * Displays journal entries in a grid and allows filtering by tags and tech stack.
 */
@Component({
  selector: 'app-journal-list',
  templateUrl: './journal-list.component.html',
  styleUrls: ['./journal-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class JournalListComponent implements OnInit {
  entries: JournalEntry[] = [];
  filteredEntries: JournalEntry[] = [];
  
  // Filter state
  selectedTags: Set<string> = new Set();
  selectedTechStack: Set<string> = new Set();
  allTags: string[] = [];
  allTechStack: string[] = [];

  constructor(private journalService: JournalService) {}

  ngOnInit(): void {
    this.journalService.getJournalEntries().subscribe(entries => {
      this.entries = entries;
      this.filteredEntries = [...entries];
      this.extractFilterOptions();
    });
  }

  private extractFilterOptions(): void {
    const tagsSet = new Set<string>();
    const techSet = new Set<string>();

    this.entries.forEach(entry => {
      entry.tags.forEach(tag => tagsSet.add(tag));
      entry.techStack.forEach(tech => techSet.add(tech));
    });

    this.allTags = Array.from(tagsSet).sort();
    this.allTechStack = Array.from(techSet).sort();
  }

  toggleTag(tag: string): void {
    if (this.selectedTags.has(tag)) {
      this.selectedTags.delete(tag);
    } else {
      this.selectedTags.add(tag);
    }
    this.applyFilters();
  }

  toggleTech(tech: string): void {
    if (this.selectedTechStack.has(tech)) {
      this.selectedTechStack.delete(tech);
    } else {
      this.selectedTechStack.add(tech);
    }
    this.applyFilters();
  }

  clearFilters(): void {
    this.selectedTags.clear();
    this.selectedTechStack.clear();
    this.filteredEntries = [...this.entries];
  }

  private applyFilters(): void {
    this.filteredEntries = this.entries.filter(entry => {
      const tagMatch = this.selectedTags.size === 0 || 
                       entry.tags.some(tag => this.selectedTags.has(tag));
      const techMatch = this.selectedTechStack.size === 0 || 
                        entry.techStack.some(tech => this.selectedTechStack.has(tech));
      return tagMatch && techMatch;
    });
  }

  isTagSelected(tag: string): boolean {
    return this.selectedTags.has(tag);
  }

  isTechSelected(tech: string): boolean {
    return this.selectedTechStack.has(tech);
  }

  get hasActiveFilters(): boolean {
    return this.selectedTags.size > 0 || this.selectedTechStack.size > 0;
  }
}
