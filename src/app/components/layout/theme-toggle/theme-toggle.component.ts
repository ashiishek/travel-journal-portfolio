import { Component, OnInit } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.component.html',
  styleUrls: ['./theme-toggle.component.scss']
})
export class ThemeToggleComponent implements OnInit {
  isNightMode = false;

  constructor(private themeService: ThemeService) {}

  ngOnInit(): void {
    this.themeService.activeTheme.subscribe(theme => {
      this.isNightMode = theme === 'night';
    });
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
