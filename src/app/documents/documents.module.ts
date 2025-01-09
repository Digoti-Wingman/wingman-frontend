import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgZorroAntdModule } from '../ng-zorro.module';
import { DocumentsListComponent } from './documents-list/documents-list.component';
import { DocumentsRoutingModule } from './documents-routing.module';
import { FormsModule } from '@angular/forms';
import { AddEditDocumentComponent } from './add-edit-document/add-edit-document.component';
import { DocumentPropertiesComponent } from './add-edit-document/document-properties/document-properties.component';
import {
  DocumentIconComponent,
  EditIconComponent,
} from '../shared/components/icon/icon.component';

@NgModule({
  declarations: [
    DocumentsListComponent,
    AddEditDocumentComponent,
    DocumentPropertiesComponent,
  ],
  imports: [
    CommonModule,
    NgZorroAntdModule,
    DocumentsRoutingModule,
    FormsModule,
    EditIconComponent,
    DocumentIconComponent,
  ],
})
export class DocumentsModule {}
