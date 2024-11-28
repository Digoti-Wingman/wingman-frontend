import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthenticationComponent } from './authentication/authentication.component';
const routes: Routes = [
  {
    path: '',
    children: [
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
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthenticationRoutingModule { }
