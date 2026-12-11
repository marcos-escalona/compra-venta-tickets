import { Routes } from '@angular/router';
import { authGuard } from './modelos/auth.guard';

export const routes: Routes = [
  
  { path: '', redirectTo: '/entradas', pathMatch: 'full' },

  {
    path: 'cuenta',
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        loadComponent: () =>
          import('./cuenta/login/login').then(m => m.LoginComponent)
      },
      {
        path: 'registro',
        loadComponent: () =>
          import('./cuenta/registro/registro').then(m => m.RegistroComponent)
      },
      {
        path: 'perfil',
        loadComponent: () =>
          import('./cuenta/perfil/perfil').then(m => m.PerfilComponent),
        canActivate: [authGuard]
      },
      {
        path: 'recuperar',
        loadComponent: () =>
          import('./cuenta/recuperar/recuperar').then(m => m.RecuperarComponent)
      },
      {
        path: 'recuperar/reseteo-contra',
        loadComponent: () =>
          import('./cuenta/recuperar/reseteo-contra/reseteo-contra').then(m => m.ResetPasswordComponent)
      },
      {
        path: 'confirmar',
        loadComponent: () =>
          import('./cuenta/confirmar/confirmar').then(m => m.ConfirmarComponent)
      }
    ]
  },

  {
    path: 'entradas',
    loadChildren: () =>
      import('./entradas/entradas-routing-module').then(m => m.EntradasRoutingModule)
  },

  { path: '**', redirectTo: '/entradas' }
];
