import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClientsRoutingModule } from './clients-routing.module';
import { ClientListComponent } from './client-list/client-list.component';
import { NgZorroAntdModule } from '../ng-zorro.module';
import { AddEditClientComponent } from './add-edit-client/add-edit-client.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
    AssumptionIconComponent,
    DeleteIconComponent, DisclaimerIconComponent,
    DocumentIconComponent,
    EditIconComponent,
    ValueDriverIconComponent,
} from '../shared/components/icon/icon.component';
import {QuillEditorComponent} from 'ngx-quill';

@NgModule({
  declarations: [ClientListComponent, AddEditClientComponent],
  imports: [
    CommonModule,
    ClientsRoutingModule,
    NgZorroAntdModule,
    FormsModule,
    ReactiveFormsModule,
    DeleteIconComponent,
    EditIconComponent,
    AssumptionIconComponent,
    ValueDriverIconComponent,
    DocumentIconComponent,
    DisclaimerIconComponent,
    QuillEditorComponent,
  ],
})
export class ClientsModule {}
