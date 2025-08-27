import { Routes } from '@angular/router';
import { LoginForm } from './pages/components/auth/login-form/login-form';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginForm },
  {
    path: 'administrador',

    loadChildren: () => import('./rutas.routing').then((r) => r.lisRutas),
  },
  { path: '**', redirectTo: '/administrador', pathMatch: 'full' },
];
