import { Component, inject, OnInit } from '@angular/core';
import { HttpService } from '../../../shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { DocumentsService } from '../../shared/services/documents.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';
import { ActivatedRoute, Router } from '@angular/router';
import { clientAdminRoutePaths } from '../../../client-admin/shared/ClientAdminRoutePaths';
import { NzModalService } from 'ng-zorro-antd/modal';
import { clients } from '../../../clients/shared/ClientApiPaths';
import { GlobalService } from '../../../shared/services/global.service';
import { RoutePaths } from '../../../shared/RoutePaths';
import {
  DeleteConfirmationComponent
} from '../../../shared/components/delete-confirmation/delete-confirmation.component';
import {documentRoutePaths} from '../../shared/DocumentRoutePaths';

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
  readonly gs = inject(GlobalService);

  readonly documentService = inject(DocumentsService);

  globalRoutes = new RoutePaths();

  currentMode: string | undefined;
  documentId!: number;
  clientAdminId!: number;
  isClientAdmin: boolean = false;
  isView: boolean = false;

  ngOnInit() {
    this.getUserList();
    this.route.params.subscribe((route: any) => {
      if (this.router.url.includes(clientAdminRoutePaths.editDocument)) {
        this.documentId = +route['document-id'];
        this.clientAdminId = +route['id'];
        this.isClientAdmin = true;
      } else {
        this.documentId = +route['id'];
      }

      if(
        this.router.url.includes(clientAdminRoutePaths.viewDocument) ||
        this.router.url.includes(documentRoutePaths.viewDocument)
      ) {
        this.isView = true;
        this.financialSettingsForm.disable();
      }
    });

    this.documentService.documentSubject.subscribe((value) => {
      if (value) {
        this.collaborators = value?.collaborators;
      }
    });
  }

  changeMode(mode: string) {
    if (mode === 'Create a Copy') {
      this.isCopyModalVisible = true;
      this.currentMode = undefined;
      return;
    } else if (mode === 'Transfer Ownership') {
      this.transferOwnershipForm.reset();
      this.isTransferModal = true;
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
    benefitRange: [null, [Validators.min(0), Validators.max(100)]],
    implementationSpeed: [null, [Validators.min(0)]],
    capitalCost: [null, [Validators.min(0), Validators.max(100)]],
  });
  onSubmitFinancialSettings() {
    if (this.financialSettingsForm.invalid) {
      this.message.error('Marked fields are mandatory');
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
          this.documentService.getDocumentDetails(this.documentId, this.documentService.isClientEdit);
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
  collaborators: any[] = [];

  // Copy Modal
  isCopyModalVisible: boolean = false;
  onCopyDocument() {
    this.http
      .postApi(`${documentsApiPaths.createCopy}/${this.documentId}/`, {})
      .subscribe({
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
    this.addCollaboratorForm.reset();
  }

  // Collaborator Modal
  isAddCollaboratorModal = false;
  addCollaboratorForm = this.fb.group({
    userId: [undefined, [Validators.required]],
    type: ['read', [Validators.required]],
  });
  userList: any[] = [];
  getUserList() {
    this.http.getApi(`${documentsApiPaths.clientUserList}/`).subscribe({
      next: (res: any) => {
        this.userList = res;
      },
      error: (error: any) => {
        console.log(error);
        this.message.error(error?.error?.message ?? 'Something went wrong');
      },
    });
  }

  onOpenModal() {
    this.isAddCollaboratorModal = true;
    this.addCollaboratorForm.reset();
  }

  onAddCollaborator() {
    if (this.addCollaboratorForm.invalid) {
      this.message.error('Marked fields are mandatory.');
      this.gs.markAllFieldsAsDirtyAndTouched(this.addCollaboratorForm);
      return;
    }

    const formValue = this.addCollaboratorForm.value;

    const data = {
      client_user_id: formValue.userId,
      read_collaborators: formValue.type === 'read',
      write_collaborators: formValue.type === 'edit',
    };

    this.http
      .postApi(
        `${documentsApiPaths.manageCollaborators}/${this.documentId}/`,
        data,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Added collaborator successfully.');
          this.documentService.getDocumentDetails(
            this.documentId,
            this.documentService.isClientEdit
          );
          this.onModalClose();
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onChangeCollaboratorStatus(id: any, status: string) {
    const data = {
      client_user_id: id,
      read_collaborators: status === 'viewer',
      write_collaborators: status === 'editor',
    };

    this.http
      .postApi(
        `${documentsApiPaths.manageCollaborators}/${this.documentId}/`,
        data,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Updated successfully.');
          this.documentService.getDocumentDetails(this.documentId, this.documentService.isClientEdit);
          this.onModalClose();
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onClickDeleteCollaborator(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Collaborator',
        onConfirm: () => this.onDelete(data),
        onCancel: () => modal.destroy(),
      },
      nzClosable: true,
      nzCentered: true,
      nzClassName: '',
      nzTitle: 'Confirmation',
      nzWidth: 450,
      nzMaskClosable: true,
    });
  }

  onDelete(data: any) {
    this.http
      .deleteApi(`${documentsApiPaths.manageCollaborators}/${this.documentId}/${data.id}/delete/`)
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully');
          this.documentService.getDocumentDetails(this.documentId, this.documentService.isClientEdit);
          this.modal.closeAll();
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  // Transfer Ownership
  isTransferModal = false;
  transferOwnershipForm = this.fb.group({
    userId: [undefined, [Validators.required]],
    confirm: [false, [Validators.required]],
  });
  onTransferOwnership() {
    if (this.transferOwnershipForm.invalid) {
      this.message.error('Marked fields are mandatory.');
      this.gs.markAllFieldsAsDirtyAndTouched(this.transferOwnershipForm);
      return;
    }

    const formValue = this.transferOwnershipForm.value;

    if (!formValue.confirm) {
      this.message.error('Please confirm');
      return;
    }

    const data = {
      new_client_user_id: formValue.userId,
    };

    this.http
      .postApi(
        `${documentsApiPaths.transferOwnership}/${this.documentId}/`,
        data,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Ownership transferred successfully.');
          this.onModalClose();
          if (!this.isClientAdmin) {
            this.router.navigate(['/', this.globalRoutes.documents]);
          }
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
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
      icon: 'collaborators.svg',
      title: 'Manage Collaborators',
      description: 'Add, edit, or remove collaborators and assign their roles.',
    },
    {
      icon: 'transfer.svg',
      title: 'Transfer Ownership',
      description: 'Transfer the ownership of this document to another user.',
    },
  ];
}
