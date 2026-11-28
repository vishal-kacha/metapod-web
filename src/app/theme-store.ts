import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type Mode = 'system' | 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeStore {
  private doc = inject(DOCUMENT);
  readonly mode = signal<Mode>('dark');

  load() {
    try {
      const m = localStorage.getItem('theme') as Mode | null;
      if (m) this.apply(m);
    } catch {}
  }
  set(m: Mode) {
    this.apply(m);
    try { localStorage.setItem('theme', m); } catch {}
  }
  private apply(m: Mode) {
    this.mode.set(m);
    this.doc.documentElement.style.colorScheme = m === 'system' ? 'light dark' : m;
  }
}
