import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientAdminRoutingModule } from './client-admin-routing.module';
import { DocumentsService } from '../documents/shared/services/documents.service';
import { UsersComponent } from './users/users.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {NgZorroAntdModule} from '../ng-zorro.module';
import {DeleteIconComponent, EditIconComponent} from '../shared/components/icon/icon.component';

@NgModule({
  declarations: [UsersComponent],
  imports: [
    CommonModule,
    ClientAdminRoutingModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
    FormsModule,
    EditIconComponent,
    DeleteIconComponent,
  ],
  providers: [DocumentsService],
})
export class ClientAdminModule {}
