import { Component, inject, OnInit } from '@angular/core';
import { GlobalService } from '../../../shared/services/global.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-opportunity-overview',
  templateUrl: './opportunity-overview.component.html',
  styleUrl: './opportunity-overview.component.scss',
})
export class OpportunityOverviewComponent implements OnInit {
  protected readonly router = inject(Router);
  protected readonly fb = inject(FormBuilder);
  protected readonly message = inject(NzMessageService);

  protected readonly gs = inject(GlobalService);

  objectives: any;
  quillInput: any;

  isAddEditPointModal: boolean = false;
  isEditModal: boolean = false;
  modalType: 'objectives' | 'challenges' | 'solution_capabilities' | undefined;

  ngOnInit() {}

  onOpenAddEditPointModal(
    type: 'objectives' | 'challenges' | 'solution_capabilities',
    data?: any,
  ) {
    this.modalType = type;

    this.isAddEditPointModal = true;
  }

  onSubmitPoint() {
    this.onModalClose();
  }

  onModalClose() {
    this.isEditModal = false;
    this.isAddEditPointModal = false;
    this.modalType = undefined;
  }
}
