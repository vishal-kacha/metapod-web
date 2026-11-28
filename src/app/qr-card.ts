import { Component, afterNextRender, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { encode } from 'uqr';

// Change this to your Play Store link once the app is live.
// Shorter link = fewer, bigger QR squares (easier to scan).
const PLAY_URL = 'https://play.google.com/store/apps/details?id=metapod.vishalkacha.me';

/** Rounded square outline helper for the three finder corners. */
const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}` +
  `h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;

@Component({
  selector: 'app-qr-card',
  imports: [MatIconModule],
  template: `
    @if (!closed()) {
      <aside class="qr">
        <a
          class="tile"
          [href]="url"
          target="_blank"
          rel="noopener"
          aria-label="Get the Metapod app"
        >
          <svg [attr.viewBox]="'0 0 ' + size + ' ' + size" aria-hidden="true">
            <path [attr.d]="dots" fill="#0e1126" shape-rendering="crispEdges" />
            <path [attr.d]="finders" fill="#0e1126" fill-rule="evenodd" />
            <rect [attr.x]="mid - 3" [attr.y]="mid - 3" width="7" height="7" rx="1.6" fill="#fff" />
            <image href="logo.png" [attr.x]="mid - 2.5" [attr.y]="mid - 2.5" width="6" height="6" />
          </svg>
        </a>
        <div class="text">
          <b>Get the Metapod app</b>
          <span>Scan to download the app from store.</span>
        </div>
        <button class="x" aria-label="Close" (click)="close()"><mat-icon>close</mat-icon></button>
      </aside>
    }
  `,
  styles: `
    .qr {
      position: fixed;
      right: 24px;
      bottom: 24px;
      z-index: 20;
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 20px 12px 12px;
      border-radius: 18px;
      background: light-dark(rgba(255, 255, 255, 0.78), rgba(46, 46, 46, 0.62));
      border: 1px solid light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.14));
      box-shadow: 0 10px 34px light-dark(rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0.5));
      -webkit-backdrop-filter: blur(18px) saturate(1.5);
      backdrop-filter: blur(18px) saturate(1.5);
    }
    .tile {
      display: block;
      width: 112px;
      height: 112px;
      padding: 8px;
      box-sizing: border-box;
      border-radius: 12px;
      background: #fff;
      transition:
        width 0.28s cubic-bezier(0.2, 0.8, 0.2, 1),
        height 0.28s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .text {
      display: flex;
      flex-direction: column;
      gap: 4px;
      max-width: 150px;
      font-size: 14px;
      line-height: 1.25;
      margin-top: -20px;
      color: var(--app-text);
      transition:
        font-size 0.28s cubic-bezier(0.2, 0.8, 0.2, 1),
        max-width 0.28s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .text span {
      color: var(--app-sub);
      font-size: 0.8em;
    }
    .x {
      display: none;
    }

    @media (hover: hover) {
      .qr:hover .tile {
        width: 168px;
        height: 168px;
      }
      .qr:hover .text {
        font-size: 19px;
        max-width: 200px;
      }
    }

    @media (max-width: 760px) {
      .qr {
        right: 12px;
        bottom: 76px;
        padding: 6px;
        gap: 0;
        border-radius: 14px;
      }
      .tile {
        width: 96px;
        height: 96px;
        padding: 6px;
        border-radius: 10px;
      }
      .text {
        display: none;
      }
      .x {
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        top: -10px;
        right: -10px;
        width: 26px;
        height: 26px;
        padding: 0;
        border: 1px solid var(--app-line);
        border-radius: 50%;
        background: var(--app-card);
        color: var(--app-text);
        cursor: pointer;
      }
      .x mat-icon {
        width: 15px;
        height: 15px;
        font-size: 15px;
      }
    }
  `,
})
export class QrCard {
  protected url = PLAY_URL;
  // 'M' error correction leaves room for the logo while keeping the code small.
  private qr = encode(PLAY_URL, { border: 0, ecc: 'M' });
  protected size = this.qr.size;
  protected mid = (this.size - 1) / 2;

  /** Data squares only: finder corners and the logo area are drawn separately. */
  protected dots = this.qr.data
    .flatMap((row: boolean[], y: number) =>
      row.map((on: boolean, x: number) =>
        on && !this.inFinder(x, y) && !this.inLogo(x, y) ? `M${x} ${y}h1v1h-1z` : '',
      ),
    )
    .join('');

  protected finders = [
    [0, 0],
    [this.size - 7, 0],
    [0, this.size - 7],
  ]
    .map(
      ([ox, oy]) =>
        rr(ox, oy, 7, 7, 0.6) + rr(ox + 1, oy + 1, 5, 5, 0.4) + rr(ox + 2, oy + 2, 3, 3, 0.6),
    )
    .join('');

  protected closed = signal(false);

  private inFinder(x: number, y: number) {
    const s = this.size;
    return (x < 7 && y < 7) || (x >= s - 7 && y < 7) || (x < 7 && y >= s - 7);
  }
  private inLogo(x: number, y: number) {
    return Math.abs(x - this.mid) <= 3 && Math.abs(y - this.mid) <= 3;
  }
  protected close() {
    this.closed.set(true);
    try {
    } catch {}
  }
}
