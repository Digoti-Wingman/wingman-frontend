import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DocumentsListComponent } from './documents-list/documents-list.component';
import { RoutePaths } from '../shared/RoutePaths';
import { documentRoutePaths } from './shared/DocumentRoutePaths';
import { AddEditDocumentComponent } from './add-edit-document/add-edit-document.component';

const routePaths = new RoutePaths();

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: DocumentsListComponent,
    // canActivate: [],
    data: {
      // permissions: {
      //   only: ['Document_List']
      // }
    },
  },
  {
    path: '',
    children: [
      {
        path: documentRoutePaths.createDocument,
        component: AddEditDocumentComponent,
        data: {
          // permissions: {
          //   only: ['Document_List']
          // }
        },
      },
      {
        path: documentRoutePaths.editDocument + '/:id',
        component: AddEditDocumentComponent,
        data: {
          // permissions: {
          //   only: ['Document_List']
          // }
        },
      },
    ],
  },
  {
    path: '**',
    redirectTo: `/${routePaths.documents}`,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DocumentsRoutingModule {}
