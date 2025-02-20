import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DocumentsListComponent } from './documents-list/documents-list.component';
import { RoutePaths } from '../shared/RoutePaths';
import { documentRoutePaths } from './shared/DocumentRoutePaths';
import { AddEditDocumentComponent } from './add-edit-document/add-edit-document.component';
import { AddEditCategoryComponentComponent } from '../masters/value-driver-category/add-edit-category-component/add-edit-category-component.component';
import { ViewCategoryComponentComponent } from '../masters/value-driver-category/view-category-component/view-category-component.component';

const globalRoutes = new RoutePaths();

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: DocumentsListComponent,
    // canActivate: [],
    data: {
      // module: 'document',
      // path: globalRoutes.documents,
    },
  },
  // First Child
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
      {
        path: documentRoutePaths.viewDocument + '/:id',
        component: AddEditDocumentComponent,
        data: {
          // permissions: {
          //   only: ['Document_List']
          // }
        },
      },
    ],
  },
  // Second Child
  {
    path: '',
    children: [
      {
        path: documentRoutePaths.editDocument + '/:id',
        children: [
          {
            path: ':category-id/' + documentRoutePaths.addComponent,
            // path: documentRoutePaths.addComponent,
            component: AddEditCategoryComponentComponent,
            // data: {
            //   // permissions: {
            //   //   only: ['Document_List']
            //   // }
            // },
          },
          {
            path: documentRoutePaths.editComponent + '/:component-id',
            component: AddEditCategoryComponentComponent,
            // data: {
            //   // permissions: {
            //   //   only: ['Document_List']
            //   // }
            // },
          },
          {
            path: documentRoutePaths.viewComponent + '/:component-id',
            component: ViewCategoryComponentComponent,
            // data: {
            //   // permissions: {
            //   //   only: ['Document_List']
            //   // }
            // },
          },
        ],
      },
      {
        path: documentRoutePaths.viewDocument + '/:id',
        children: [
          {
            path: documentRoutePaths.viewComponent + '/:component-id',
            component: ViewCategoryComponentComponent,
          },
        ],
      },
    ],
  },
  {
    path: '**',
    redirectTo: `/${globalRoutes.documents}`,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DocumentsRoutingModule {}
