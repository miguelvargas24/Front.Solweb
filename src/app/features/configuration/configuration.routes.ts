import { Routes } from '@angular/router';

export const CONFIGURATION_ROUTES: Routes = [
    {
        path: 'users',
        loadComponent: () => import('./pages/users/users.component').then(m => m.UsersComponent)
    },
    {
        path: 'profiles',
        loadComponent: () => import('./pages/profiles/profiles.component').then(m => m.ProfilesComponent)
    },
    {
        path: '',
        redirectTo: 'users',
        pathMatch: 'full'
    }
];
