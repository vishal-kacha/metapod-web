import { Injectable, computed, signal } from '@angular/core';

export interface Todo { id: number; t: string; d: boolean; }

@Injectable({ providedIn: 'root' })
export class TodoStore {
  readonly todos = signal<Todo[]>([]);
  readonly done = computed(() => this.todos().filter(x => x.d).length);
  readonly left = computed(() => this.todos().length - this.done());

  /** Call in the browser only (afterNextRender) so prerendered HTML matches hydration. */
  load() {
    try {
      const raw = localStorage.getItem('todos');
      if (raw) this.todos.set(JSON.parse(raw));
    } catch {}
  }
  private save() {
    try { localStorage.setItem('todos', JSON.stringify(this.todos())); } catch {}
  }
  add(t: string) {
    t = t.trim();
    if (!t) return;
    this.todos.update(l => [{ id: Date.now(), t, d: false }, ...l]);
    this.save();
  }
  toggle(id: number) {
    this.todos.update(l => l.map(x => (x.id === id ? { ...x, d: !x.d } : x)));
    this.save();
  }
  remove(id: number) {
    this.todos.update(l => l.filter(x => x.id !== id));
    this.save();
  }
  clearDone() {
    this.todos.update(l => l.filter(x => !x.d));
    this.save();
  }
}
