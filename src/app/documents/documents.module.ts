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
  DeleteIconComponent,
  DocumentIconComponent,
  EditIconComponent,
  InvestmentIconComponent,
  OpportunityIconComponent,
  SettingsIconComponent,
  SummaryIconComponent,
  ValueDriverIconComponent,
} from '../shared/components/icon/icon.component';
import { OpportunityOverviewComponent } from './add-edit-document/opportunity-overview/opportunity-overview.component';
import {
  QuillEditorComponent,
  QuillViewComponent,
  QuillViewHTMLComponent,
} from 'ngx-quill';
import { DocumentsService } from './shared/services/documents.service';
import { AddViewCommentComponent } from '../shared/components/add-view-comment/app-view-comment.component';
import { InvestmentsComponent } from './add-edit-document/investments/investments.component';
import { ValueDriversComponent } from './add-edit-document/value-drivers/value-drivers.component';
import { AssumptionsComponent } from './add-edit-document/assumptions/assumptions.component';
import { SummaryComponent } from './add-edit-document/summary/summary.component';
import {
  BaseChartDirective,
  provideCharts,
  withDefaultRegisterables,
} from 'ng2-charts';
import { SettingsComponent } from './add-edit-document/settings/settings.component';

@NgModule({
  declarations: [
    DocumentsListComponent,
    AddEditDocumentComponent,
    DocumentPropertiesComponent,
    OpportunityOverviewComponent,
    AssumptionsComponent,
    InvestmentsComponent,
    ValueDriversComponent,
    SummaryComponent,
    SettingsComponent,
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
    QuillViewHTMLComponent,
    QuillEditorComponent,
    QuillViewComponent,
    AddViewCommentComponent,
    DeleteIconComponent,
    BaseChartDirective,
  ],
  providers: [DocumentsService, provideCharts(withDefaultRegisterables())],
})
export class DocumentsModule {}
