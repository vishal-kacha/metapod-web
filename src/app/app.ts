import { Component, afterNextRender, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ThemeStore } from './theme-store';
import { QrCard } from './qr-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule, QrCard],
  template: `
    <div class="shell">
      <nav class="rail" aria-label="Main">
        <div class="brand">
          <img src="logo.png" alt="" width="40" height="40" /><span>Metapod</span>
        </div>
        @for (l of links; track l.path) {
          <a
            class="tab"
            [routerLink]="l.path"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }"
          >
            <mat-icon>{{ l.icon }}</mat-icon><span>{{ l.label }}</span>
          </a>
        }
      </nav>
      <main>
        <div class="page"><router-outlet /></div>
      </main>
    </div>
    <app-qr-card />
  `,
  styles: `
    .shell {
      display: flex;
      min-height: 100vh;
    }
    .rail {
      position: sticky;
      top: 0;
      align-self: flex-start;
      height: 100vh;
      width: 232px;
      box-sizing: border-box;
      padding: 24px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      background: var(--app-rail);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 0 12px 28px;
      font-size: 20px;
      font-weight: 800;
    }
    .brand img {
      border-radius: 10px;
    }
    .tab {
      position: relative;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px;
      border-radius: 10px;
      color: var(--app-sub);
      text-decoration: none;
      font-weight: 500;
      transition:
        background 0.15s,
        color 0.15s;
    }
    .tab.active {
      color: var(--app-text);
    }
    .tab.active::before {
      content: '';
      position: absolute;
      left: -12px;
      top: 10px;
      bottom: 10px;
      width: 3px;
      border-radius: 0 3px 3px 0;
      background: var(--app-text);
    }
    main {
      flex: 1;
      min-width: 0;
      display: flex;
      justify-content: center;
    }
    .page {
      width: 100%;
      max-width: 640px;
      box-sizing: border-box;
      padding: 56px 24px 64px;
    }

    @media (max-width: 760px) {
      .shell {
        display: block;
      }
      .rail {
        position: fixed;
        inset: auto 0 0 0;
        top: auto;
        width: auto;
        height: 62px;
        z-index: 10;
        flex-direction: row;
        justify-content: space-around;
        padding: 0;
        gap: 0;
        border-right: 0;
        border-top: 1px solid var(--app-line);
      }
      .brand {
        display: none;
      }
      .tab {
        flex: 1;
        flex-direction: column;
        justify-content: center;
        gap: 2px;
        font-size: 11px;
        border-radius: 0;
        background: none !important;
        padding: 6px 0;
      }
      .tab.active::before {
        left: 30%;
        right: 30%;
        top: auto;
        bottom: 0;
        width: auto;
        height: 2px;
        border-radius: 0;
      }
      .page {
        padding: 32px 16px 96px;
      }
    }
  `,
})
export class App {
  private theme = inject(ThemeStore);
  links = [
    { path: '/', label: 'Todo', icon: 'checklist' },
    { path: '/info', label: 'Info', icon: 'person' },
  ];
  constructor() {
    afterNextRender(() => this.theme.load());
  }
}
