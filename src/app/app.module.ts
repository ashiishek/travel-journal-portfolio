import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Routing
import { AppRoutingModule } from './app-routing.module';

// Core Services (provided in root, but imported here for clarity)
import { JournalService } from './core/services/journal.service';
import { ThemeService } from './core/services/theme.service';

// Layout Components
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/layout/header/header.component';
import { FooterComponent } from './components/layout/footer/footer.component';
import { ThemeToggleComponent } from './components/layout/theme-toggle/theme-toggle.component';

// Page Components
import { HomeComponent } from './components/home/home.component';
import { JourneyComponent } from './pages/journey/journey.component';
import { ProjectDetailsComponent } from './pages/project-details/project-details.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';

// Feature Components
import { MapComponent } from './components/map/map.component';
import { JournalEntryComponent } from './components/journal-entry/journal-entry.component';
import { JournalListComponent } from './components/journal-list/journal-list.component';

// Shared UI Components
import { BadgeComponent } from './shared/ui/badge.component';
import { ChipComponent } from './shared/ui/chip.component';
import { ButtonComponent } from './shared/ui/button.component';

@NgModule({
  declarations: [
    // Layout
    AppComponent,
    HeaderComponent,
    FooterComponent,
    ThemeToggleComponent,

    // Pages
    HomeComponent,
    JourneyComponent,
    ProjectDetailsComponent,
    AboutComponent,
    ContactComponent,

    // Feature Components
    MapComponent,
    JournalEntryComponent,
    JournalListComponent,

    // Shared UI
    BadgeComponent,
    ChipComponent,
    ButtonComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule
  ],
  providers: [JournalService, ThemeService],
  bootstrap: [AppComponent]
})
export class AppModule { }
