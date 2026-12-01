import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'about',
    title: 'About us | KubePath',
    loadComponent: () => import('./pages/about/about').then(({ About }) => About),
  },
];
