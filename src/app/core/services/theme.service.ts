import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

type Theme = 'day' | 'night';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private renderer: Renderer2;
  private _activeTheme = new BehaviorSubject<Theme>('day');
  public readonly activeTheme: Observable<Theme> = this._activeTheme.asObservable();

  constructor(rendererFactory: RendererFactory2) {
    this.renderer = rendererFactory.createRenderer(null, null);
    this.loadTheme();
  }

  private loadTheme(): void {
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) {
      this.setTheme(savedTheme, false);
    } else {
      this.setTheme('day', false); // Default theme
    }
  }

  setTheme(theme: Theme, save: boolean = true): void {
    this.renderer.setAttribute(document.body, 'data-theme', theme);
    this._activeTheme.next(theme);
    if (save) {
      localStorage.setItem('theme', theme);
    }
  }

  toggleTheme(): void {
    const newTheme = this._activeTheme.value === 'day' ? 'night' : 'day';
    this.setTheme(newTheme);
  }

  isNightTheme(): boolean {
    return this._activeTheme.value === 'night';
  }
}
