import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AddEditClientComponent } from '../clients/add-edit-client/add-edit-client.component';
import { clientAdminRoutePaths } from './shared/ClientAdminRoutePaths';
import { AddEditDocumentComponent } from '../documents/add-edit-document/add-edit-document.component';
import { AddEditCategoryComponentComponent } from '../masters/value-driver-category/add-edit-category-component/add-edit-category-component.component';
import { ViewCategoryComponentComponent } from '../masters/value-driver-category/view-category-component/view-category-component.component';
import { UsersComponent } from './users/users.component';
import { RoutePaths } from '../shared/RoutePaths';
import { DocumentsListComponent } from '../documents/documents-list/documents-list.component';
import { routeGuard } from '../shared/guards/route.guard';
import {TeamComponent} from '../team/team.component';

const globalRoutes = new RoutePaths();

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: globalRoutes.users,
        component: UsersComponent,
        canActivate: [routeGuard],
        data: {
          module: 'user',
          path: `/${globalRoutes.client_admin}/${globalRoutes.users}`,
        },
      },
      {
        path: globalRoutes.documents,
        component: DocumentsListComponent,
        canActivate: [routeGuard],
        data: {
          module: 'document',
          path: `/${globalRoutes.client_admin}/${globalRoutes.documents}`,
        },
      },
      {
        path: globalRoutes.teams,
        component: TeamComponent,
        canActivate: [routeGuard],
        data: {
          module: 'internal_teams',
          path: `/${globalRoutes.client_admin}/${globalRoutes.teams}`,
        },
      }
    ],
  },
  {
    path: '',
    children: [
      {
        path: globalRoutes.documents,
        children: [
          {
            path: clientAdminRoutePaths.viewDocument + '/:document-id',
            component: AddEditDocumentComponent,
          },
          {
            path: clientAdminRoutePaths.editDocument + '/:document-id',
            component: AddEditDocumentComponent,
          },
        ],
        data: {
          module: 'document',
          path: '/' + globalRoutes.client_admin + '/' + globalRoutes.documents,
        },
      },
    ]
  },
  {
    path: '',
    children: [
      {
        path: globalRoutes.documents,
        children: [
          {
            path: clientAdminRoutePaths.editDocument + '/:document-id',
            children: [
              {
                path: ':category-id/' + clientAdminRoutePaths.addComponent,
                component: AddEditCategoryComponentComponent,
              },
              {
                path: clientAdminRoutePaths.editComponent + '/:component-id',
                component: AddEditCategoryComponentComponent,
              },
              {
                path: clientAdminRoutePaths.viewComponent + '/:component-id',
                component: ViewCategoryComponentComponent,
              },
            ],
          },
          {
            path: clientAdminRoutePaths.viewDocument + '/:document-id',
            children: [
              {
                path: clientAdminRoutePaths.viewComponent + '/:component-id',
                component: ViewCategoryComponentComponent,
              },
            ],
          },
        ],
        data: {
          module: 'document',
          path: '/' + globalRoutes.client_admin + '/' + globalRoutes.documents,
        },
      },
    ]
  },
  {
    path: '**',
    redirectTo: '/',
  },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClientAdminRoutingModule {}
