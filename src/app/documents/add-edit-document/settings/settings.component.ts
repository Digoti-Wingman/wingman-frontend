import { Component, inject, OnInit } from '@angular/core';
import { HttpService } from '../../../shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { DocumentsService } from '../../shared/services/documents.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';
import { ActivatedRoute, Router } from '@angular/router';
import { clientAdminRoutePaths } from '../../../client-admin/shared/ClientAdminRoutePaths';
import {NzModalService} from 'ng-zorro-antd/modal';
import {clients} from '../../../clients/shared/ClientApiPaths';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent implements OnInit {
  readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);
  readonly http = inject(HttpService);
  readonly message = inject(NzMessageService);
  readonly modal = inject(NzModalService);
  readonly fb = inject(FormBuilder);

  readonly documentService = inject(DocumentsService);

  currentMode: string | undefined;
  documentId!: number;
  clientAdminId!: number;
  isClientAdmin: boolean = false;

  ngOnInit() {
    this.route.params.subscribe((route: any) => {
      if (this.router.url.includes(clientAdminRoutePaths.editDocument)) {
        this.documentId = +route['document-id'];
        this.clientAdminId = +route['id'];
        this.isClientAdmin = true;
      } else {
        this.documentId = +route['id'];
      }
    });

    this.documentService.documentSubject.subscribe((value) => {
      if (value) {
      }
    });
  }

  changeMode(mode: string) {
    if(mode === 'Create a Copy') {
      this.isCopyModalVisible = true;
      this.currentMode = undefined;
      return;
    }

    this.currentMode = mode;
    this.patchForms();
  }

  patchForms() {
    if (this.currentMode === 'Financial Settings') {
      this.financialSettingsForm.patchValue({
        financialHorizon: this.documentService.documentDetails?.planning_range,
        benefitRange: this.documentService.documentDetails?.benefit_range,
        implementationSpeed:
          this.documentService.documentDetails?.implementation_months,
        capitalCost: this.documentService.documentDetails?.cost_of_capital,
      });
    }
  }

  // Financial Settings
  financialSettingsForm: FormGroup = this.fb.group({
    financialHorizon: [null],
    benefitRange: [null],
    implementationSpeed: [null],
    capitalCost: [null],
  });
  onSubmitFinancialSettings() {
    if (this.financialSettingsForm.invalid) {
      this.message.error("Marked fields are mandatory");
      this.financialSettingsForm.markAllAsTouched();
      return;
    }

    const formValue = this.financialSettingsForm.value;
    const formData = {
      planning_range: formValue.financialHorizon,
      benefit_range: formValue.benefitRange,
      implementation_months: formValue.implementationSpeed,
      cost_of_capital: formValue.capitalCost,
    };

    this.http
      .putApi(
        `${documentsApiPaths.documentDetails}/${this.documentId}/${documentsApiPaths.financialSettings}/`,
        formData,
      )
      .subscribe({
        next: (res) => {
          this.documentService.getDocumentDetails(this.documentId, );
          this.message.success('Saved successfully');
          this.currentMode = undefined;
          this.financialSettingsForm.reset();
        },
        error: (err) => {
          console.log(err);
          this.message.error(err?.error?.message ?? 'Something went wrong');
        },
      });
  }

  // Collaborators
  collaborators: any[] = [
    {
      name: 'Vipul Singh',
      role: 'editor',
      is_deleted: false,
      email: 'singhvipul96@gmail.com',
    },
    {
      name: 'Shyam Kunal',
      role: 'viewer',
      is_deleted: false,
      email: 'singhvipul96@gmail.com',
    },
    {
      name: 'Dheeraj Kumar',
      role: 'editor',
      is_deleted: false,
      email: 'singhvipul96@gmail.com',
    },
  ];

  // Copy Modal
  isCopyModalVisible: boolean = false;
  onCopyDocument() {
    this.http.postApi(`${documentsApiPaths.createCopy}/${this.documentId}/`, {}).subscribe({
      next: (res: any) => {
        this.message.success('Document copied successfully');
        this.onModalClose();
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(err?.error?.message ?? 'Something went wrong.');
      },
    });
  }

  onModalClose() {
    this.modal.closeAll();
  }

  settings: any[] = [
    {
      icon: 'financial-settings.svg',
      title: 'Financial Settings',
      description:
        'Adjust financial parameters and settings for your documents.',
    },
    {
      icon: 'copy.svg',
      title: 'Create a Copy',
      description: 'Duplicate this document to create a new version.',
    },
    {
      icon: 'document-properties.svg',
      title: 'Document Properties',
      description:
        "View and update details related to the document's metadata.",
    },
    {
      icon: 'advance-settings.svg',
      title: 'Advanced Settings',
      description:
        'Access and modify advanced configurations for this document.',
    },
    {
      icon: 'collaborators.svg',
      title: 'Manage Collaborators',
      description: 'Add, edit, or remove collaborators and assign their roles.',
    },
    {
      icon: 'document-sharing.svg',
      title: 'Document Sharing',
      description: 'Set sharing options and permissions for this document.',
    },
    {
      icon: 'transfer.svg',
      title: 'Transfer Ownership',
      description: 'Transfer the ownership of this document to another user.',
    },
  ];
}
