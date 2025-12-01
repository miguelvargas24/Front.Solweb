import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login/login').then(m => m.Login)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./core/layout/main-layout/main-layout').then(m => m.MainLayout),
    canActivate: [authGuard], // Proteger el dashboard con AuthGuard
    children: [
      {
        path: 'configuration',
        loadChildren: () => import('./features/configuration/configuration.routes').then(m => m.CONFIGURATION_ROUTES)
      }
    ]
  },
  {
    path: '',
    redirectTo: '/login', // Redirigir a login por defecto
    pathMatch: 'full'
  }
];
