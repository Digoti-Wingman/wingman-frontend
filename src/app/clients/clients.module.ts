import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClientsRoutingModule } from './clients-routing.module';
import { ClientListComponent } from './client-list/client-list.component';
import { NgZorroAntdModule } from '../ng-zorro.module';
import { AddEditClientComponent } from './add-edit-client/add-edit-client.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  DeleteIconComponent,
  EditIconComponent,
} from '../shared/components/icon/icon.component';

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
  ],
})
export class ClientsModule {}
