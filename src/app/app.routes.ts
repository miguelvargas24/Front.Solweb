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
        path: '',
        loadComponent: () => import('./features/dashboard/pages/dashboard-page/dashboard-page').then(m => m.DashboardPage)
      },
      {
        path: 'configuration',
        loadChildren: () => import('./features/configuration/configuration.routes').then(m => m.CONFIGURATION_ROUTES)
      },
      {
        path: 'registros/donantes',
        loadComponent: () => import('./features/registros/pages/donantes/donantes.component').then(m => m.DonantesComponent)
      },
      {
        path: 'registros/beneficiarios',
        loadComponent: () => import('./features/registros/pages/beneficiarios/beneficiarios.component').then(m => m.BeneficiariosComponent)
      },
      {
        path: 'registros/alimentos',
        loadComponent: () => import('./features/registros/pages/alimentos/alimentos.component').then(m => m.AlimentosComponent)
      },
      {
        path: 'operaciones/donaciones',
        loadComponent: () => import('./features/operaciones/pages/donaciones/donaciones.component').then(m => m.DonacionesComponent)
      },
      {
        path: 'operaciones/distribuciones',
        loadComponent: () => import('./features/operaciones/pages/distribuciones/distribuciones.component').then(m => m.DistribucionesComponent)
      },
      {
        path: 'inventario',
        loadComponent: () => import('./features/inventario/pages/inventario/inventario.component').then(m => m.InventarioComponent)
      }
    ]
  },
  {
    path: '',
    redirectTo: '/login', // Redirigir a login por defecto
    pathMatch: 'full'
  }
];
