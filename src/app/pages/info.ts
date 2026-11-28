import { Component, inject } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { ThemeStore } from '../theme-store';

@Component({
  selector: 'app-info',
  imports: [MatButtonToggleModule, MatIconModule],
  template: `
    <h1 class="big">INFO</h1>

    <p class="label">THEME</p>
    <mat-button-toggle-group [value]="theme.mode()" (change)="theme.set($event.value)" hideSingleSelectionIndicator aria-label="Theme">
      <mat-button-toggle value="system"><mat-icon>brightness_auto</mat-icon> Auto</mat-button-toggle>
      <mat-button-toggle value="light"><mat-icon>light_mode</mat-icon> Light</mat-button-toggle>
      <mat-button-toggle value="dark"><mat-icon>dark_mode</mat-icon> Dark</mat-button-toggle>
    </mat-button-toggle-group>

    <p class="label">ABOUT</p>
    <div class="card about">
      <img src="logo.png" alt="" width="56" height="56" />
      <div>
        <div class="name">Metapod</div>
        <div class="sub">Plan · Do · Complete</div>
        <div class="sub small">Version 1.0.0</div>
      </div>
    </div>
    <div class="card sub">
      A tiny offline todo app. Tick a task to complete it, use the bin to delete it.
      Everything is stored in your browser on this device.
    </div>
  `,
  styles: `
    .sub { color: var(--app-sub); }
    .small { font-size: 12px; margin-top: 2px; }
    .about { display: flex; align-items: center; gap: 16px; }
    .about img { border-radius: 10px; }
    .name { font-size: 20px; font-weight: 800; }
    mat-button-toggle-group {
      width: 100%; --mat-button-toggle-background-color: var(--app-card); --mat-button-toggle-text-color: var(--app-sub);
      --mat-button-toggle-selected-state-background-color: var(--app-line); --mat-button-toggle-selected-state-text-color: var(--app-text);
      --mat-button-toggle-divider-color: var(--app-line);
    }
    mat-button-toggle { flex: 1; }
  `,
})
export class Info {
  protected theme = inject(ThemeStore);
}
