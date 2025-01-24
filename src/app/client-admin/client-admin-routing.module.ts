import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from '@angular/router';
import {AddEditClientComponent} from '../clients/add-edit-client/add-edit-client.component';
import {clientAdminRoutePaths} from './shared/ClientAdminRoutePaths';
import {AddEditDocumentComponent} from '../documents/add-edit-document/add-edit-document.component';

const routes: Routes = [
  {
    path: '',
    component: AddEditClientComponent,
  },
  {
    path: clientAdminRoutePaths.viewDocument + '/:documentId',
    component: AddEditDocumentComponent,
  },
  {
    path: clientAdminRoutePaths.editDocument + '/:documentId',
    component: AddEditDocumentComponent,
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
