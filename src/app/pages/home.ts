import { Component, afterNextRender, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { TodoStore } from '../todo-store';

@Component({
  selector: 'app-home',
  imports: [MatButtonModule, MatCheckboxModule, MatFormFieldModule, MatIconModule, MatInputModule, MatProgressBarModule],
  template: `
    <h1 class="big">{{ headline().a }}<br />{{ headline().b }}</h1>

    <div class="card">
      <mat-progress-bar mode="determinate" [value]="percent()" />
      <div class="row">
        <span class="sub">Completed</span>
        <span><b class="n">{{ store.done() }}</b><span class="sub"> / {{ store.todos().length }}</span></span>
      </div>
    </div>

    <div class="card add">
      <mat-form-field appearance="fill" class="clean-field" subscriptSizing="dynamic">
        <input matInput #box placeholder="Add a task" (keydown.enter)="add(box)" />
      </mat-form-field>
      <button mat-icon-button aria-label="Add task" (click)="add(box)"><mat-icon>add</mat-icon></button>
    </div>

    @for (t of store.todos(); track t.id) {
      <div class="card item">
        <mat-checkbox [checked]="t.d" (change)="store.toggle(t.id)">
          <span [class.done]="t.d">{{ t.t }}</span>
        </mat-checkbox>
        <button mat-icon-button class="del" aria-label="Delete task" (click)="store.remove(t.id)">
          <mat-icon>delete</mat-icon>
        </button>
      </div>
    }

    @if (store.done() > 0) {
      <div class="clear"><button mat-button (click)="store.clearDone()">Clear completed</button></div>
    }
  `,
  styles: `
    .row { display: flex; justify-content: space-between; align-items: baseline; margin-top: 12px; }
    .sub { color: var(--app-sub); font-size: 13px; }
    .n { font-size: 22px; font-weight: 700; }
    .add { display: flex; align-items: center; gap: 8px; padding: 6px 8px 6px 16px; }
    .add mat-form-field { flex: 1; --mdc-outlined-text-field-outline-color: transparent; }
    .item { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px 4px 4px; }
    .done { color: var(--app-sub); text-decoration: line-through; }
    .del { opacity: .45; transition: opacity .15s; }
    .item:hover .del, .del:focus-visible { opacity: 1; }
    .clear { text-align: right; }
    mat-progress-bar { --mat-progress-bar-active-indicator-color: var(--app-text); }
    mat-checkbox { --mat-checkbox-selected-icon-color: var(--app-accent); --mat-checkbox-selected-checkmark-color: #000; }
  `,
})
export class Home {
  protected store = inject(TodoStore);
  protected percent = computed(() => (this.store.todos().length ? (this.store.done() / this.store.todos().length) * 100 : 0));
  protected headline = computed(() => {
    if (!this.store.todos().length) return { a: 'NO', b: 'TASKS' };
    if (this.store.left() === 0) return { a: 'ALL', b: 'DONE' };
    return { a: String(this.store.left()), b: 'TO DO' };
  });
  constructor() {
    afterNextRender(() => this.store.load());
  }
  protected add(box: HTMLInputElement) {
    this.store.add(box.value);
    box.value = '';
  }
}
