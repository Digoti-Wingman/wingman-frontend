import { Component, inject, OnInit } from '@angular/core';
import { DocumentsService } from '../../shared/services/documents.service';
import { HttpService } from '../../../shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../../shared/services/global.service';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzModalService } from 'ng-zorro-antd/modal';
import { DeleteConfirmationComponent } from '../../../shared/components/delete-confirmation/delete-confirmation.component';
import { clientAdminRoutePaths } from '../../../client-admin/shared/ClientAdminRoutePaths';
import {positiveNumberPattern} from '../../../shared/global.variables';

@Component({
  selector: 'app-investments',
  templateUrl: './investments.component.html',
  styleUrl: './investments.component.scss',
})
export class InvestmentsComponent implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  message = inject(NzMessageService);
  modal = inject(NzModalService);
  gs = inject(GlobalService);
  fb = inject(FormBuilder);

  documentService = inject(DocumentsService);
  http = inject(HttpService);

  horizonValue!: number;
  documentId!: number;
  clientAdminId!: number;
  horizonTable: any[] = [];
  investments: any[] = [];
  totalInvestments: any;

  isEditInvestment: boolean = false;

  addEditInvestmentForm: FormGroup = this.fb.group({
    id: [undefined, []],
    name: [undefined, [Validators.required]],
    yearlyValues: this.fb.array([]),
  });

  totalCalculatedAmount: any = 0;

  categoryCreate: { name: string; total: string; listOfYears: Array<string> } =
    {
      name: '',
      total: '',
      listOfYears: [],
    };

  ngOnInit() {
    this.route.params.subscribe((route) => {
      if (
        this.router.url.includes(clientAdminRoutePaths.editDocument) ||
        this.router.url.includes(clientAdminRoutePaths.viewDocument)
      ) {
        this.documentId = +route['document-id'];
        this.clientAdminId = +route['id'];
      } else {
        this.documentId = +route['id'];
      }
    });

    this.documentService.documentSubject.subscribe((value: any) => {
      if (value) {
        this.horizonValue = value?.planning_range;
        this.yearlyValues.clear();
        this.horizonTable = [];

        for (let i = 1; i <= this.horizonValue; i++) {
          this.horizonTable.push(i);
          this.categoryCreate.listOfYears.push('');
          this.yearlyValues.push(
            new FormControl(undefined, [Validators.required, Validators.pattern(positiveNumberPattern)]),
          );
        }

      }
    });
    this.getInvestmentsData();
  }

  get yearlyValues(): FormArray {
    return this.addEditInvestmentForm.get('yearlyValues') as FormArray;
  }

  isLoading = false;
  isSaving = false;
  getInvestmentsData() {
    this.isLoading = true;
    this.http
      .getApi(`${documentsApiPaths.documentInvestments}/${this.documentId}`)
      .subscribe({
        next: (res: any) => {
          this.investments = res?.data?.investments;

          [this.totalInvestments] = this.investments.splice(
            this.investments?.findIndex(
              (investment: any) =>
                investment.category?.toString()?.toLowerCase() === 'total',
            ),
            1,
          );
          this.isLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isLoading = false;
        },
      });
  }

  onClickEditInvestment(data: any) {
    this.addEditInvestmentForm.patchValue({
      id: data?.id,
      name: data?.category,
      yearlyValues: data?.list_of_years,
    });

    this.onInputAmount();

    this.isEditInvestment = true;
  }

  onAddSaveInvestment() {
    if(this.documentService.isView) {
      this.message.error('Cannot add or edit investments in view mode!');
      return;
    }

    if (this.addEditInvestmentForm.invalid) {
      this.message.error('Marked fields are mandatory.');
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditInvestmentForm);
      return;
    }

    this.isSaving = true;
    const formValues = this.addEditInvestmentForm.value;

    const formData: any = {
      category: formValues.name,
      list_of_years: formValues.yearlyValues,
    };

    if (!this.isEditInvestment) {
      this.http
        .postApi(
          `${documentsApiPaths.documentInvestments}/create/${this.documentId}/`,
          formData,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success('Added successfully');
            this.addEditInvestmentForm.reset();
            this.getInvestmentsData();
            this.documentService.getDocumentDetails(this.documentId, this.documentService.isClientView);
            this.totalCalculatedAmount = 0;
            this.isSaving = false;
          },
          error: (error: any) => {
            this.isSaving = false;
            console.log(error);
            this.message.error(error?.error?.message ?? 'Something went wrong');
          },
        });
    } else {
      // formData.id = formValues.id;
      this.http
        .putApi(
          `${documentsApiPaths.documentInvestments}/${this.documentId}/${formValues.id}/update/`,
          formData,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success('Saved successfully');
            this.addEditInvestmentForm.reset();
            this.isEditInvestment = false;
            this.getInvestmentsData();
            this.documentService.getDocumentDetails(this.documentId, this.documentService.isClientView);
            this.totalCalculatedAmount = 0;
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

  onClickDelete(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Investment',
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

  onInputAmount() {
    const formValue = this.addEditInvestmentForm.value;

    let total = formValue?.yearlyValues?.reduce(
      (acc: number, value: number) => acc + value,
      0,
    );

    this.totalCalculatedAmount = total;
  }

  onDelete(data: any) {
    this.isSaving = true;
    this.http
      .deleteApi(
        `${documentsApiPaths.documentInvestments}/${this.documentId}/${data.id}/delete/`,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully');
          this.getInvestmentsData();
          this.modal.closeAll();
          this.isSaving = false;
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isSaving = false;
        },
      });
  }

  onProceed() {
    this.router.navigate([], {
      queryParams: {
        tab:
          +this.route.snapshot.queryParams['tab'] +
          (this.documentService.documentDetails?.show_summary ? 1 : 2), // If summary is not ready yet then user will get to the settings page
      },
    });
  }
}
