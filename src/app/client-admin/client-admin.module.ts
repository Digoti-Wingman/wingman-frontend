import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientAdminRoutingModule } from './client-admin-routing.module';
import {DocumentsService} from '../documents/shared/services/documents.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ClientAdminRoutingModule],
  providers: [DocumentsService]
})
export class ClientAdminModule {}
