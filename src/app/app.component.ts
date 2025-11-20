import { Component } from '@angular/core';
import { RouterOutlet, ActivatedRoute } from '@angular/router';
import { pageAnimations } from './animations/page-animations';

/**
 * AppComponent - Root component of the Travel Journal application.
 * Manages page transitions using route data animations.
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  animations: [pageAnimations]
})
export class AppComponent {
  constructor(private route: ActivatedRoute) {}

  /**
   * Determines the animation state for route transitions.
   * Used by Angular's routeAnimations trigger to animate page changes.
   */
  prepareRoute(outlet: RouterOutlet): string {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  }
}
