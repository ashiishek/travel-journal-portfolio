import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Pages
import { HomeComponent } from './components/home/home.component';
import { JourneyComponent } from './pages/journey/journey.component';
import { ProjectDetailsComponent } from './pages/project-details/project-details.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';

/**
 * Route configuration with animation keys for page transitions.
 * Each route has a data property with an 'animation' key used in AppComponent.
 */
const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    data: { animation: 'Home' }
  },
  {
    path: 'journey',
    component: JourneyComponent,
    data: { animation: 'Journey' }
  },
  {
    path: 'project/:slug',
    component: ProjectDetailsComponent,
    data: { animation: 'Project' }
  },
  {
    path: 'about',
    component: AboutComponent,
    data: { animation: 'About' }
  },
  {
    path: 'contact',
    component: ContactComponent,
    data: { animation: 'Contact' }
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    enableTracing: false, // Set to true for debugging
    scrollPositionRestoration: 'top'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
