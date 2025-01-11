import { Component, inject, OnInit } from '@angular/core';
import { GlobalService } from '../../../shared/services/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';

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

  objectives: any;
  challenges: any;
  solutionCapabilities: any;
  customerStories: any;
  quillInput: any;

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

  ngOnInit() {
    this.route.params.subscribe((route) => {
      this.documentId = +route['id'];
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
    this.router.navigate([], {
      queryParams: { tab: +this.route.snapshot.queryParams['tab'] + 1 },
    });
  }

  onModalClose() {
    this.isEditModal = false;
    this.isAddEditPointModal = false;
    this.isPreviewModal = false;
    this.modalType = undefined;
  }
}
