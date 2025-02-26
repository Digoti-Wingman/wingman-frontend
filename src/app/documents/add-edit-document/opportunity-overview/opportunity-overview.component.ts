import { Component, inject, OnInit } from '@angular/core';
import { GlobalService } from '../../../shared/services/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from '../../../shared/services/http.service';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';
import {clientAdminRoutePaths} from '../../../client-admin/shared/ClientAdminRoutePaths';
import {DocumentsService} from '../../shared/services/documents.service';

@Component({
  selector: 'app-opportunity-overview',
  templateUrl: './opportunity-overview.component.html',
  styleUrl: './opportunity-overview.component.scss',
})
export class OpportunityOverviewComponent implements OnInit {
  protected readonly router = inject(Router);
  protected readonly route = inject(ActivatedRoute);
  protected readonly fb = inject(FormBuilder);
  protected readonly message = inject(NzMessageService);

  protected readonly gs = inject(GlobalService);
  protected readonly http = inject(HttpService);
  protected readonly documentService = inject(DocumentsService);

  objectives: any;
  challenges: any;
  solutionCapabilities: any;
  customerStories: any;
  quillInput: any;

  isCreateMode = false;
  isAddEditPointModal: boolean = false;
  isEditModal: boolean = false;
  modalType:
    | 'objectives'
    | 'challenges'
    | 'solution_capabilities'
    | 'customer_stories'
    | undefined;

  comments: any[] = [];
  comment: string = '';

  isPreviewModal: boolean = false;
  documentId!: number;
  clientAdminId!: number;

  ngOnInit() {
    this.route.params.subscribe((route) => {
      if(
        this.router.url.includes(clientAdminRoutePaths.editDocument) ||
        this.router.url.includes(clientAdminRoutePaths.viewDocument)
      ) {
        this.documentId = +route['document-id'];
        this.clientAdminId = +route['id'];
      } else {
        this.documentId = +route['id'];
      }

      this.getDocumentOpportunityOverview();
    });
  }

  isLoading = false;
  isSaving = false;
  getDocumentOpportunityOverview() {
    this.isLoading = true;
    this.http
      .getApi(`${documentsApiPaths.opportunityOverview}/${this.documentId}/`)
      .subscribe({
        next: (res: any) => {
          if(!res?.data) {
            this.isCreateMode = true;
          }
          this.objectives = res?.data?.objectives;
          this.challenges = res?.data?.challenges;
          this.solutionCapabilities = res?.data?.solution_capabilities;
          this.customerStories = res?.data?.customer_stories;
          this.isLoading = false;
        },
        error: (error: any) => {
          if (error?.status !== 404) {
            console.log(error);
            this.message.error(error?.error?.message ?? 'Something went wrong');
          } else {
            this.isCreateMode = true;
          }
          this.isLoading = false;
        },
      });
  }

  onOpenAddEditPointModal(
    type:
      | 'objectives'
      | 'challenges'
      | 'solution_capabilities'
      | 'customer_stories',
    data?: any,
  ) {
    if(this.documentService.isView) {
      this.message.error('Cannot edit while viewing.');
      return;
    }

    this.modalType = type;

    if (this.modalType === 'objectives') {
      this.quillInput = this.objectives;
    } else if (this.modalType === 'challenges') {
      this.quillInput = this.challenges;
    } else if (this.modalType === 'solution_capabilities') {
      this.quillInput = this.solutionCapabilities;
    } else if (this.modalType === 'customer_stories') {
      this.quillInput = this.customerStories;
    } else {
      this.quillInput = undefined;
      this.message.error('Invalid Operation');
      return;
    }

    // if(this.quillInput?)
    console.log(this.quillInput);

    this.isAddEditPointModal = true;
  }

  onSavePoint() {
    if (this.modalType === 'objectives') {
      this.objectives = this.quillInput;
    } else if (this.modalType === 'challenges') {
      this.challenges = this.quillInput;
    } else if (this.modalType === 'solution_capabilities') {
      this.solutionCapabilities = this.quillInput;
    } else if (this.modalType === 'customer_stories') {
      this.customerStories = this.quillInput;
    } else {
      this.message.error('Invalid Operation');
      return;
    }
    this.quillInput = undefined;
    this.onModalClose();
  }

  onProceed() {
    if(this.documentService.isView) {
      this.router.navigate([], {
        queryParams: { tab: +this.route.snapshot.queryParams['tab'] + 1 },
      });
      return;
    }

    if (
      (this.objectives?.obs?.length === 1 &&
        this.objectives?.obs[0].insert === '\n') ||
      (this.challenges?.obs?.length === 1 &&
        this.challenges?.obs[0].insert === '\n') ||
      (this.solutionCapabilities?.obs?.length === 1 &&
        this.solutionCapabilities?.obs[0].insert === '\n') ||
      (this.customerStories?.obs?.length === 1 &&
        this.customerStories?.obs[0].insert === '\n')
    ) {
      this.message.error('Please enter data in all fields.');
      return;
    }

    this.isSaving = true;

    const formData: any = {
      document_detail: this.documentId,
      objectives: this.objectives,
      challenges: this.challenges,
      solution_capabilities: this.solutionCapabilities,
      customer_stories: this.customerStories,
    };

    if (this.isCreateMode) {
      this.http
        .postApi(
          `${documentsApiPaths.opportunityOverview}/${this.documentId}/create/`,
          formData,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success('Saved successfully.');
            this.router.navigate([], {
              queryParams: { tab: +this.route.snapshot.queryParams['tab'] + 1 },
            });
            this.isSaving = false;
          },
          error: (error: any) => {
            console.log(error);
            this.message.error(error?.error?.message ?? 'Something went wrong');
            this.isSaving = false;
          },
        });
    } else {
      this.http
        .putApi(
          `${documentsApiPaths.opportunityOverview}/${this.documentId}/update/`,
          formData,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success('Saved successfully.');
            this.router.navigate([], {
              queryParams: { tab: +this.route.snapshot.queryParams['tab'] + 1 },
            });
            this.isSaving = false;
          },
          error: (error: any) => {
            console.log(error);
            this.message.error(error?.error?.message ?? 'Something went wrong');
            this.isSaving = false;
          },
        });
    }
  }

  onModalClose() {
    this.isEditModal = false;
    this.isAddEditPointModal = false;
    this.isPreviewModal = false;
    this.modalType = undefined;
  }
}
