import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClientsRoutingModule } from './clients-routing.module';
import { ClientListComponent } from './client-list/client-list.component';
import { NgZorroAntdModule } from '../ng-zorro.module';
import { AddClientComponent } from './client-list/add-client/add-client.component';


@NgModule({
  declarations: [
    ClientListComponent,
    AddClientComponent
  ],
  imports: [
    CommonModule,
    ClientsRoutingModule,
    NgZorroAntdModule
  ]
})
export class ClientsModule { }
