import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { JournalService } from '../../core/services/journal.service';
import { JournalEntry } from '../../core/models/journal-entry.model';

/**
 * Interactive map component displaying journal entry pins.
 * Shows a stylized SVG map with hover tooltips for entry locations.
 */
@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MapComponent implements OnInit {
  entries: JournalEntry[] = [];
  hoveredPin: string | null = null;

  // Map viewBox dimensions (world map proportions)
  mapViewBox = '0 0 1000 600';

  constructor(private journalService: JournalService) {}

  ngOnInit(): void {
    this.journalService.getJournalEntries().subscribe(entries => {
      this.entries = entries;
    });
  }

  /**
   * Converts lat/lng coordinates to SVG viewBox coordinates.
   * Latitude ranges from -90 to 90, Longitude ranges from -180 to 180
   * SVG viewBox is 0-1000 (x) and 0-600 (y)
   */
  getXCoordinate(lng: number): number {
    return ((lng + 180) / 360) * 1000;
  }

  getYCoordinate(lat: number): number {
    return ((90 - lat) / 180) * 600;
  }

  onPinHover(entryId: string): void {
    this.hoveredPin = entryId;
  }

  onPinLeave(): void {
    this.hoveredPin = null;
  }

  navigateToEntry(entry: JournalEntry): void {
    // Navigation handled by template routerLink
  }
}
