import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'no-tabs',
    loadComponent: () => import('./pages/no-tabs/no-tabs.page').then( m => m.NoTabsPage)
  },
  {
    path: '',
    redirectTo: '/no-tabs',
    pathMatch: 'full'
  }
];
