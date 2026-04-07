import { Routes } from '@angular/router';
import { UserLayout } from './shared/user-layout/user-layout';
import { Courses } from './courses/courses';
import { userAuthGuard } from '../../user-auth-guard';
import { Dashboard } from '../user/dashboard/dashboard';
import { Player } from './player/player';
import { Orders } from './orders/orders';
import { Order } from './order/order';

export const USER_ROUTES: Routes = [
  {
    path: '',
    component: UserLayout,
    canMatch: [userAuthGuard],
    children: [
      { path: '', component: Dashboard },
      { path: 'courses', component: Courses },
      { path: 'courses/:name', component: Player},
      { path: 'orders', component: Orders },
      { path: 'order/:id', component: Order },
    ],
  },
];
