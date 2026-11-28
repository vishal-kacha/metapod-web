import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'MetaPod', loadComponent: () => import('./pages/home').then((m) => m.Home) },
  {
    path: 'info',
    title: 'Info · MetaPod',
    loadComponent: () => import('./pages/info').then((m) => m.Info),
  },
  {
    path: 'privacy',
    title: 'Privacy Policy · MetaPod',
    loadComponent: () => import('./pages/privacy').then((m) => m.Privacy),
  },
  { path: '**', redirectTo: '' },
];
