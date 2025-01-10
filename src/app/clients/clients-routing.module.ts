import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientRoutePaths } from './shared/ClientRoutePaths';
import { ClientListComponent } from './client-list/client-list.component';
import { AddEditClientComponent } from './add-edit-client/add-edit-client.component';
import { ViewCategoryComponentComponent } from '../masters/value-driver-category/view-category-component/view-category-component.component';
import { AddEditCategoryComponentComponent } from '../masters/value-driver-category/add-edit-category-component/add-edit-category-component.component';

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

  // First Child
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
  // Second Child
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
        path: routePaths.editClient + '/:id',
        children: [
          {
            path: routePaths.editComponent + '/:component-id',
            component: AddEditCategoryComponentComponent,
          },
          {
            path: routePaths.viewComponent + '/:component-id',
            component: ViewCategoryComponentComponent,
          },
        ],
      },
      {
        path: routePaths.viewClient + '/:id',
        children: [
          {
            path: routePaths.viewComponent + '/:component-id',
            component: ViewCategoryComponentComponent,
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClientsRoutingModule {}
