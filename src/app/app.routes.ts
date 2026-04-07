import { Routes } from '@angular/router';

export const routes: Routes = [// Lazy load the feature modules
  { path: '', loadChildren: () => import('./modules/public/public-routes').then(m => m.PUBLIC_ROUTES)},
  { path: 'admin', loadChildren: () => import('./modules/admin/admin-routes').then(m => m.ADMIN_ROUTES)},
  { path: 'user', loadChildren: () => import('./modules/user/user-routes').then(m => m.USER_ROUTES)},
];
