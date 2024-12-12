import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientRoutePaths } from './shared/ClientRoutePaths';
import { ClientListComponent } from './client-list/client-list.component';
import { AddClientComponent } from './client-list/add-client/add-client.component';

const route_path= new ClientRoutePaths()

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        component: ClientListComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        },
      },
    ]
  },

  // first child 
  {
    path: '',
    children: [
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
            component: AddClientComponent
          }
        ]
      },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClientsRoutingModule { }
