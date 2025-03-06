import { Component, inject, OnInit } from '@angular/core';
import { GlobalService } from '../../../shared/services/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RoutePaths } from '../../../shared/RoutePaths';
import { documentRoutePaths } from '../../shared/DocumentRoutePaths';
import { DocumentsService } from '../../shared/services/documents.service';
import { HttpService } from '../../../shared/services/http.service';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';
import {clientAdminRoutePaths} from '../../../client-admin/shared/ClientAdminRoutePaths';

@Component({
  selector: 'app-document-properties',
  templateUrl: './document-properties.component.html',
  styleUrl: './document-properties.component.scss',
})
export class DocumentPropertiesComponent implements OnInit {
  private readonly message = inject(NzMessageService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly gs = inject(GlobalService);
  protected readonly http = inject(HttpService);
  protected readonly documentService = inject(DocumentsService);

  protected readonly globalRoutes = new RoutePaths();

  propertiesForm!: FormGroup;

  isSubmitting: boolean = false;
  isSaving: boolean = false;

  ngOnInit() {
    this.createForm();
    this.getLists();

    if(this.documentService.isView) {
      this.propertiesForm.disable();
    }

    this.documentService.documentSubject.subscribe((value: any) => {
      if (value) {
        this.patchForm(value);
      }
    });
  }

  getLists() {
    this.gs.getProductList();
    this.gs.getIndustryList();
    this.gs.getGeographyList();
  }

  createForm(data?: any) {
    this.propertiesForm = this.fb.group({
      logo: [undefined, []],
      accountName: [data?.account_name, [Validators.required]],
      opportunityId: [data?.opportunity_id, []],
      documentName: [data?.document_name, [Validators.required]],
      currency: [data?.currency ?? 'USD', [Validators.required]],
      conversionRate: [data?.currency_value, []],
      planningRange: [data?.planning_range, []],
      industry: [data?.industry[0]?.id ?? undefined, [Validators.required]],
      geography: [data?.geography[0]?.id ?? undefined, [Validators.required]],
      product: [data?.product ?? undefined, [Validators.required]],
    });

    this.propertiesForm.get('currency')?.valueChanges.subscribe((value) => {
      if (value === 'USD') {
        this.propertiesForm.get('conversionRate')?.clearValidators();
      } else {
        this.propertiesForm
          .get('conversionRate')
          ?.setValidators([Validators.required]);
      }
    });
  }

  patchForm(data: any) {
    let imageName: string = '';
    if (data?.company_logo_image) {
      const parts = data?.company_logo_image?.split('/');
      imageName = parts[parts?.length - 1];
    }
    this.propertiesForm.patchValue({
      logo: imageName ? { name: imageName } : undefined,
      accountName: data?.account_name,
      opportunityId: data?.opportunity_id,
      documentName: data?.document_name,
      currency: data?.currency,
      conversionRate: data?.currency === 'USD' ? 1 : data?.currency_value,
      planningRange: data?.planning_range,
      industry: data?.industry[0]?.id ?? undefined,
      geography: data?.geography[0]?.id ?? undefined,
      product: data?.product?.map((product: any) => product?.id),
    });
  }

  selectedFile: File | null = null;
  imagePreview: string | null = null;
  handleChange(info: any) {
    if (info?.file) {
      this.selectedFile = info?.file?.originFileObj;
      if (info?.file?.originFileObj) {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.imagePreview = e.target?.result as string;
        };
        reader.readAsDataURL(info?.file?.originFileObj);
      }
      this.propertiesForm.get('logo')?.patchValue(info?.file?.originFileObj);
    }
  }

  onClearFile() {
    if(this.imagePreview) {
      this.imagePreview = null;
      let imageName: string = '';
      if (this.documentService.documentDetails?.company_logo_image) {
        const parts = this.documentService.documentDetails?.company_logo_image?.split('/');
        imageName = parts[parts?.length - 1];
      }
      this.propertiesForm.patchValue({
        logo: imageName ? { name: imageName } : undefined
      });
      return;
    }
    if (
      this.documentService.isEdit &&
      this.documentService.documentDetails.company_logo_image
    ) {
      this.onDeleteLogo();
    }
    this.selectedFile = null;
    this.imagePreview = null;
    this.propertiesForm.get('logo')?.patchValue(undefined);
  }

  onCancel() {
    this.router.navigate(['/', this.globalRoutes.documents]);
  }

  onDeleteLogo() {
    this.isSaving = true;
    this.http
      .deleteApi(
        `${documentsApiPaths.documentDetails}/${this.documentService.editViewId}/delete-logo/`,
      )
      .subscribe({
        next: (res: any) => {
          this.selectedFile = null;
          this.propertiesForm.get('logo')?.patchValue(undefined);
          if (this.documentService.editViewId) {
            this.documentService.getDocumentDetails(
              this.documentService.editViewId,
              this.documentService.isClientEdit
            );
          }
          this.isSaving = false;
        },
        error: (error: any) => {
          console.log(error);
          this.isSaving = false;
          // this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onSubmit() {
    if(this.documentService.isView) {
      if(this.documentService.isClientView) {

        this.router.navigate(
          [
            `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${clientAdminRoutePaths.viewDocument}/${this.documentService.editViewId}`
          ],
          {
            queryParams: {
              tab: 1,
            },
          },
        );
      } else {
        this.router.navigate(
          [
            '/',
            this.globalRoutes.documents,
            documentRoutePaths.viewDocument,
            this.documentService.editViewId,
          ],
          {
            queryParams: {
              tab: 1,
            },
          },
        );
      }
      return;
    }

    if (this.propertiesForm.invalid) {
      this.message.error('Marked fields are mandatory');
      this.gs.markAllFieldsAsDirtyAndTouched(this.propertiesForm);
      this.isSubmitting = true;
      return;
    }

    this.isSaving = true;

    const formValue = this.propertiesForm.value;

    const formData = new FormData();
    formData.append(
      'client_relationship_id',
      this.documentService.isClientEdit ?
        this.documentService.clientAdminId
        : this.gs.userDetails?.client_id
    ); // currently static, will be dynamic as per current client's
    formData.append('account_name', formValue?.accountName);
    formData.append('opportunity_id', formValue?.opportunityId);
    formData.append('document_name', formValue?.documentName);
    formData.append('currency', formValue?.currency);
    formData.append(
      'currency_value',
      formValue?.currency === 'USD' ? 1 : formValue?.conversionRate,
    );
    formData.append('planning_range', formValue?.planningRange);
    formData.append('industry', formValue?.industry);
    formData.append('geography', formValue?.geography);

    for (let product of formValue.product) {
      formData.append('product', product);
    }

    if (this.selectedFile) {
      formData.append('company_logo_image', this.selectedFile);
    }

    if (!this.documentService.isEdit && !this.documentService.isClientEdit) {
      this.http
        .postApi(`${documentsApiPaths.documentDetails}/create/`, formData)
        .subscribe({
          next: (res: any) => {
            this.message.success('Document created successfully.');
            this.router.navigate(
              [
                '/',
                this.globalRoutes.documents,
                documentRoutePaths.editDocument,
                res?.data?.id,
              ],
              {
                queryParams: {
                  tab: 1,
                },
              },
            );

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
          `${documentsApiPaths.documentDetails}/${this.documentService.editViewId}/update/`,
          formData,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success('Saved successfully.');
            this.router.navigate([], {
              queryParams: { tab: 1 },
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
}
