import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component';
import { OrderComponent } from './components/order.component';
import { BuildComponent } from './components/build.component';
import { CartComponent } from './components/cart.component';
import { LoginComponent } from './components/login.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Pizzeria | Home' },
  { path: 'order', component: OrderComponent, title: 'Pizzeria | Order' },
  { path: 'build', component: BuildComponent, title: 'Pizzeria | Build Pizza' },
  { path: 'cart', component: CartComponent, title: 'Pizzeria | Checkout' },
  { path: 'login', component: LoginComponent, title: 'Pizzeria | Sign In' },
  { path: '**', redirectTo: '' }
];
