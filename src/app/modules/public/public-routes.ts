import { Routes } from '@angular/router';
import { MainLayout } from './shared/main-layout/main-layout';
import { Login } from './login/login';
import { Home } from './home/home';
import { Signup } from './signup/signup';
import { Courses } from './courses/courses';
import { Unauthorize } from './unauthorize/unauthorize';
import { Course } from './course/course';
import { Cart } from './cart/cart';
import { Payment } from './payment/payment';
import { Receipt } from './receipt/receipt';

export const PUBLIC_ROUTES: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: Home },
      { path: 'login', component: Login },
      { path: 'signup', component: Signup },
      { path: 'courses', component: Courses },
      { path: 'courses/:name', component: Course },
      { path: 'cart', component: Cart },
      { path: 'payment', component: Payment },
      { path: 'receipt', component: Receipt },
      { path: 'unauthorized', component: Unauthorize}
    ],
  },
];
