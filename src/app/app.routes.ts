import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        // component: ,
        redirectTo: '/under-maintenance',
        pathMatch: 'full'
    },
    {
        path: 'not-found',
        loadComponent: () => import('./pages/errors/404/not-found.component').then(component => component.NotFoundComponent),
        title: 'Página não encontrada'
    },
    {
        path: 'under-maintenance',
        loadComponent: () => import('./pages/maintenance/container/maintenance.container').then(component => component.MaintenanceContainer),
        title: 'Site em contrução'
    },
    {
        path: '**',
        redirectTo: '/',
        pathMatch: 'full'
    }
];
