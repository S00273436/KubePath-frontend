import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'KubePath | Learn Kubernetes',
    loadComponent: () => import('./pages/home/home').then(({ Home }) => Home),
  },
  {
    path: 'lessons',
    title: 'Lesson list | KubePath',
    loadComponent: () => import('./pages/lessons/lessons').then(({ Lessons }) => Lessons),
  },
  {
    path: 'lessons/:id',
    title: 'Lesson | KubePath',
    loadComponent: () => import('./pages/lesson-detail/lesson-detail').then(({ LessonDetail }) => LessonDetail),
  },
  {
    path: 'about',
    title: 'About us | KubePath',
    loadComponent: () => import('./pages/about/about').then(({ About }) => About),
  },
  {
    path: 'login',
    title: 'Sign in | KubePath',
    loadComponent: () => import('./pages/login/login').then(({ Login }) => Login),
  },
  {
    path: 'register',
    title: 'Register | KubePath',
    loadComponent: () => import('./pages/register/register').then(({ Register }) => Register),
  },
];
