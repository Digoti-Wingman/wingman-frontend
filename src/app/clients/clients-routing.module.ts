import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientRoutePaths } from './shared/ClientRoutePaths';
import { ClientListComponent } from './client-list/client-list.component';
import { AddEditClientComponent } from './add-edit-client/add-edit-client.component';

const routePaths = new ClientRoutePaths();

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: ClientListComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },

  // first child
  {
    path: '',
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
    children: [
      {
        path: routePaths.addClient,
        component: AddEditClientComponent,
      },
      {
        path: routePaths.editClient + '/:id',
        component: AddEditClientComponent,
      },
      {
        path: routePaths.viewClient + '/:id',
        component: AddEditClientComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClientsRoutingModule {}
