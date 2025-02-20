import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AuthenticationComponent } from './authentication/authentication.component';
import { AuthenticationRoutePaths } from './shared/AuthenticationRoutePaths';

const route_path = new AuthenticationRoutePaths();
const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: route_path.login,
        component: AuthenticationComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        },
      },
      {
        path: route_path.first_time_login,
        component: AuthenticationComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        },
      },
      {
        path: route_path.forgot_reset_password,
        component: AuthenticationComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        },
      },
      {
        path: route_path.otp_verification,
        component: AuthenticationComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        },
      },
      {
        path: route_path.reset_password_success,
        component: AuthenticationComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        },
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthenticationRoutingModule {}
