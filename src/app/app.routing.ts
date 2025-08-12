import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';

import { AuthGuard } from '../app/pages/guards/auth.guard';
import { LoginComponent } from './login/login.component';
import { LoginGuard } from '../app/pages/guards/loginauth.guard';
import { AdminLayoutsComponent } from './layouts/admin-layouts/admin-layouts.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [LoginGuard]
  },
  {
    path: '',
    component: AdminLayoutsComponent,
    canActivate: [AuthGuard],
    loadChildren: () => import('./layouts/admin-layouts/admin-layout.module').then(m => m.AdminLayoutModule)
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forRoot(routes, {
      useHash: true
    })
  ],
  exports: [RouterModule],
})
export class AppRoutingModule { }
