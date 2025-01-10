import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgZorroAntdModule } from '../ng-zorro.module';
import { DocumentsListComponent } from './documents-list/documents-list.component';
import { DocumentsRoutingModule } from './documents-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddEditDocumentComponent } from './add-edit-document/add-edit-document.component';
import { DocumentPropertiesComponent } from './add-edit-document/document-properties/document-properties.component';
import {
  AssumptionIconComponent,
  DocumentIconComponent,
  EditIconComponent,
  InvestmentIconComponent,
  OpportunityIconComponent,
  SettingsIconComponent,
  SummaryIconComponent,
  ValueDriverIconComponent,
} from '../shared/components/icon/icon.component';
import { OpportunityOverviewComponent } from './add-edit-document/opportunity-overview/opportunity-overview.component';

@NgModule({
  declarations: [
    DocumentsListComponent,
    AddEditDocumentComponent,
    DocumentPropertiesComponent,
    OpportunityOverviewComponent,
  ],
  imports: [
    CommonModule,
    NgZorroAntdModule,
    DocumentsRoutingModule,
    FormsModule,
    EditIconComponent,
    DocumentIconComponent,
    OpportunityIconComponent,
    AssumptionIconComponent,
    ValueDriverIconComponent,
    InvestmentIconComponent,
    SummaryIconComponent,
    SettingsIconComponent,
    ReactiveFormsModule,
  ],
})
export class DocumentsModule {}
