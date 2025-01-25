import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from '@angular/router';
import {AddEditClientComponent} from '../clients/add-edit-client/add-edit-client.component';
import {clientAdminRoutePaths} from './shared/ClientAdminRoutePaths';
import {AddEditDocumentComponent} from '../documents/add-edit-document/add-edit-document.component';
import {
  AddEditCategoryComponentComponent
} from '../masters/value-driver-category/add-edit-category-component/add-edit-category-component.component';
import {
  ViewCategoryComponentComponent
} from '../masters/value-driver-category/view-category-component/view-category-component.component';

const routes: Routes = [
  {
    path: '',
    component: AddEditClientComponent,
  },
  {
    path: clientAdminRoutePaths.viewDocument + '/:document-id',
    component: AddEditDocumentComponent,
  },
  {
    path: clientAdminRoutePaths.editDocument + '/:document-id',
    component: AddEditDocumentComponent,
  },
  {
    path: clientAdminRoutePaths.editDocument + '/:document-id',
    children: [
      {
        path: ':category-id/' + clientAdminRoutePaths.addComponent,
        component: AddEditCategoryComponentComponent
      },
      {
        path: clientAdminRoutePaths.editComponent + '/:component-id',
        component: AddEditCategoryComponentComponent
      },
      {
        path: clientAdminRoutePaths.viewComponent + '/:component-id',
        component: ViewCategoryComponentComponent
      },
    ],
  },
  {
    path: '**',
    redirectTo: '/',
  },
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
  ],
  exports: [RouterModule],
})
export class ClientAdminRoutingModule { }
