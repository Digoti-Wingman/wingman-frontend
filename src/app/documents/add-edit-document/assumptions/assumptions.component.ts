import { Component, inject, OnInit } from '@angular/core';
import { GlobalService } from '../../../shared/services/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpService } from '../../../shared/services/http.service';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';
import { NzMessageService } from 'ng-zorro-antd/message';
import { clientAdminRoutePaths } from '../../../client-admin/shared/ClientAdminRoutePaths';
import { FormBuilder, Validators } from '@angular/forms';
import { positiveNumberPattern } from '../../../shared/global.variables';
import { DocumentsService } from '../../shared/services/documents.service';

@Component({
  selector: 'app-assumptions',
  templateUrl: './assumptions.component.html',
  styleUrl: './assumptions.component.scss',
})
export class AssumptionsComponent implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  message = inject(NzMessageService);
  fb = inject(FormBuilder);

  gs = inject(GlobalService);
  http = inject(HttpService);
  documentService = inject(DocumentsService);

  documentId!: number;
  clientAdminId!: number;

  assumptionTabIndex = 0;
  assumptionData: any[] = [];
  displayAssumptionData: any[] = [];
  totalVisibleProducts!: number;

  filterSearch: string = '';
  filterAssumptionIndustry: any[] = [];
  filterAssumptionGeography: any[] = [];

  isView: boolean = false;

  ngOnInit() {
    this.route.params.subscribe((route: any) => {
      if (
        this.router.url.includes(clientAdminRoutePaths.editDocument) ||
        this.router.url.includes(clientAdminRoutePaths.viewDocument)
      ) {
        this.documentId = +route['document-id'];
        this.clientAdminId = +route['id'];
      } else {
        this.documentId = +route['id'];
      }
      this.getDocumentAssumptions();
    });
    this.getLists();
  }

  getLists() {
    this.gs.getIndustryList();
    this.gs.getGeographyList();
  }

  isLoading: boolean = false;
  isSaving: boolean = false;
  sharedAssumptions: any[] = [];
  displaySharedAssumptions: any[] = [];
  filterSearchAssumptions: string = '';
  filterSearchInput: { [any: string]: string } = {};
  getDocumentAssumptions() {
    this.isLoading = true;
    this.http
      .getApi(
        `${documentsApiPaths.documentInputAssumptions}/${this.documentId}/`,
      )
      .subscribe({
        next: (res: any) => {
          const sharedIndex = res?.data?.findIndex(
            (product: any) => product?.product_name === 'Shared Assumptions',
          );
          this.sharedAssumptions = res?.data[sharedIndex]?.assumptions;
          this.displaySharedAssumptions = this.sharedAssumptions;
          res?.data?.splice(sharedIndex, 1);

          this.assumptionData = res?.data;
          this.displayAssumptionData = res?.data;
          this.totalVisibleProducts = res?.data?.length;

          this.formatAssumptions();
          this.assumptionData.forEach((data, index) =>
            this.onFilterAssumptions(index),
          );
          this.isLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong.');
          this.isLoading = false;
        },
      });
  }

  formatAssumptions() {
    this.assumptionData = this.assumptionData?.filter(
      (product: any) => product?.assumptions?.length !== 0,
    );

    this.assumptionData.forEach((product) => {
      this.filterSearchInput[product?.product_name] = '';
    });
  }

  onFilter() {
    const filterData = JSON.parse(JSON.stringify(this.assumptionData));

    for (let i = 0; i < filterData.length; i++) {
      const data = filterData[i];

      data.assumptions = data?.assumptions?.filter((item: any) =>
        item?.name?.toLowerCase()?.includes(this.filterSearch?.toLowerCase()),
      );
    }

    this.displayAssumptionData = filterData;
  }

  onFilterAssumptions(index: number) {
    const filterData = JSON.parse(JSON.stringify(this.assumptionData));

    const data = filterData[index];

    data.assumptions = data?.assumptions?.filter((item: any) =>
      item?.name
        ?.toLowerCase()
        ?.includes(
          this.filterSearchInput[
            this.assumptionData[index]?.product_name
          ]?.toLowerCase(),
        ),
    );

    this.displayAssumptionData = filterData;
  }

  onFilterShared() {
    let filterData = JSON.parse(JSON.stringify(this.sharedAssumptions));

    filterData = filterData?.filter((item: any) =>
      item?.name
        ?.toLowerCase()
        ?.includes(this.filterSearchAssumptions?.toLowerCase()),
    );

    this.displaySharedAssumptions = filterData;
  }

  currentAssumption: any;
  addEditAssumptionForm = this.fb.group({
    value: [
      undefined,
      [
        Validators.required,
        Validators.pattern(positiveNumberPattern),
        Validators.min(1),
      ],
    ],
    comment: [undefined, []],
  });
  isEditAssumptionModal: boolean = false;
  assumptionName: string | undefined = '';
  onOpenEditAssumptionModal(data: any) {
    this.currentAssumption = data;
    this.addEditAssumptionForm.patchValue({
      value: data?.document_value,
      comment: data?.comment,
    });

    this.assumptionName = data?.name;
    this.isEditAssumptionModal = true;
  }

  onModalClose() {
    this.currentAssumption = undefined;
    this.isEditAssumptionModal = false;
    this.addEditAssumptionForm.reset();
    this.assumptionName = undefined;
  }

  onSaveAssumption() {
    if (this.addEditAssumptionForm.invalid) {
      this.message.error('Marked fields are mandatory');
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditAssumptionForm);
      return;
    }

    this.isSaving = true;

    const formValue = this.addEditAssumptionForm.value;

    const data = {
      document_value: formValue?.value,
      comment: formValue?.comment,
    };

    this.http
      .putApi(
        `${documentsApiPaths.documentInputAssumptions}/${this.documentId}/${this.currentAssumption?.id}/update/`,
        data,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Value updated');
          this.getDocumentAssumptions();
          this.onModalClose();
          this.isSaving = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isSaving = false;
        },
      });
  }

  onProceed() {
    this.router.navigate([], {
      queryParams: { tab: +this.route.snapshot.queryParams['tab'] + 1 },
    });
  }
}
