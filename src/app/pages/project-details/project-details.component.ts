import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { JournalService } from '../../core/services/journal.service';
import { JournalEntry } from '../../core/models/journal-entry.model';

/**
 * Project details page component.
 * Displays full project information including cover image, story, highlights, tech stack, gallery, and links.
 */
@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectDetailsComponent implements OnInit {
  entry: JournalEntry | null = null;
  currentGalleryIndex = 0;
  activeSection: 'story' | 'highlights' | 'tech' | 'gallery' | 'links' = 'story';

  constructor(
    private journalService: JournalService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      this.journalService.getJournalEntryBySlug(slug).subscribe(entry => {
        if (entry) {
          this.entry = entry;
        } else {
          // Redirect to journey page if project not found
          this.router.navigate(['/journey']);
        }
      });
    });
  }

  setActiveSection(section: 'story' | 'highlights' | 'tech' | 'gallery' | 'links'): void {
    this.activeSection = section;
  }

  onSectionClick(sectionName: string): void {
    const validSections = ['story', 'highlights', 'tech', 'gallery', 'links'];
    if (validSections.includes(sectionName)) {
      this.setActiveSection(sectionName as 'story' | 'highlights' | 'tech' | 'gallery' | 'links');
    }
  }

  nextGalleryImage(): void {
    if (this.entry && this.currentGalleryIndex < this.entry.gallery.length - 1) {
      this.currentGalleryIndex++;
    }
  }

  prevGalleryImage(): void {
    if (this.currentGalleryIndex > 0) {
      this.currentGalleryIndex--;
    }
  }

  goToGalleryImage(index: number): void {
    this.currentGalleryIndex = index;
  }
}
