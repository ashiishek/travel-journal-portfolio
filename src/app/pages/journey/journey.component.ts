import { Component, ChangeDetectionStrategy } from '@angular/core';

/**
 * Journey page component - combines an interactive map with filterable journal list.
 * Provides an overview of all projects across different locations.
 */
@Component({
  selector: 'app-journey',
  templateUrl: './journey.component.html',
  styleUrls: ['./journey.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class JourneyComponent {}
