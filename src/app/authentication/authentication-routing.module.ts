import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AuthenticationComponent } from './authentication/authentication.component';
import { RoutePaths } from '../shared/RoutePaths';

const globalRoutes = new RoutePaths();

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: globalRoutes.authentication + '/login',
  },
  {
    path: 'login',
    component: AuthenticationComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: 'first-time-login',
    component: AuthenticationComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: 'forgot-password',
    component: AuthenticationComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: 'reset-password',
    component: AuthenticationComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: 'reset-password-success',
    component: AuthenticationComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: '**',
    redirectTo: '/' + globalRoutes.authentication + '/login',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthenticationRoutingModule {}
