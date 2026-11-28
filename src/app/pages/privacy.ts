import { Component } from '@angular/core';

@Component({
  selector: 'app-privacy',
  template: `
    <h1 class="big">PRIVACY<br />POLICY</h1>
    <p class="sub">Metapod · Last updated: 28 November 2026</p>

    <h2>Summary</h2>
    <p>Metapod does not collect, transmit or share any personal data. Everything you create stays on your device.</p>

    <h2>Data stored on your device</h2>
    <p>The app saves your task list and your theme choice (Auto, Light or Dark) in your browser's local storage so they are still there next time. This data never leaves your device. Clearing your browser data or uninstalling the mobile app deletes it.</p>

    <h2>Data we collect</h2>
    <p>None. There are no accounts, no analytics, no advertising and no crash reporting, and the app makes no network requests with your data.</p>

    <h2>Permissions</h2>
    <p>The Android app does not request any special permissions.</p>

    <h2>Children</h2>
    <p>The app collects no information from anyone, including children under 13.</p>

    <h2>Changes</h2>
    <p>If this policy changes, the updated version will be posted on this page with a new date.</p>

    <h2>Contact</h2>
    <p>Questions? Email <a href="mailto:hello@vishalkacha.me">hello@vishalkacha.me</a>.</p>
  `,
  styles: `
    .sub { color: var(--app-sub); margin: -8px 0 8px; }
    h2 { font-size: 17px; margin: 28px 0 6px; padding-top: 20px; border-top: 1px solid var(--app-line); }
    p { margin: 0 0 12px; line-height: 1.6; }
    a { color: var(--app-accent); }
  `,
})
export class Privacy {}
