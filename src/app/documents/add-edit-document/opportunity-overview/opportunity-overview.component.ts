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

  objectivesPoints: any[] = [];

  isAddEditPointModal: boolean = false;
  isEditModal: boolean = false;
  modalType: 'objectives' | 'challenges' | 'solution_capabilities' | undefined;
  addEditPointForm!: FormGroup;

  ngOnInit() {
    this.addEditPointForm = this.fb.group({
      id: [undefined, []],
      type: [undefined, [Validators.required]],
      title: [undefined, [Validators.required]],
      description: [undefined, [Validators.required]],
    });
  }

  onOpenAddEditPointModal(
    type: 'objectives' | 'challenges' | 'solution_capabilities',
    data?: any,
  ) {
    this.modalType = type;
    this.addEditPointForm.get('type')?.patchValue(type);

    if (data) {
      this.addEditPointForm.patchValue({
        id: data?.id ?? undefined,
        title: data?.title ?? undefined,
        description: data?.description ?? undefined,
      });
    }

    this.isAddEditPointModal = true;
  }

  onSubmitPoint() {
    if (this.addEditPointForm.invalid) {
      this.message.error('Marked fields are mandatory');
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditPointForm);
      return;
    }

    this.objectivesPoints.push({ ...this.addEditPointForm.value });
    this.onModalClose();
  }

  onModalClose() {
    this.addEditPointForm.reset();
    this.isEditModal = false;
    this.isAddEditPointModal = false;
    this.modalType = undefined;
  }
}
