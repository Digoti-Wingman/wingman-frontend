import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientRoutePaths } from './shared/ClientRoutePaths';
import { ClientListComponent } from './client-list/client-list.component';
import { AddEditClientComponent } from './add-edit-client/add-edit-client.component';

const route_path = new ClientRoutePaths();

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
        path: route_path.add_client,
        component: AddEditClientComponent,
      },
      {
        path: route_path.edit_client + '/:id',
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
