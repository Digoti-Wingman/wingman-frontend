import { inject, Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { MastersApiPaths } from '../../masters/shared/MastersAPIPaths';
import { AbstractControl, FormArray, FormGroup } from '@angular/forms';
import { exportDataApiPath, importDataApiPath } from '../global.variables';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService } from 'ng-zorro-antd/modal';
import { QuillDeltaToHtmlConverter } from 'quill-delta-to-html';
import { Router } from '@angular/router';
import { RoutePaths } from '../RoutePaths';

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
  private message = inject(NzMessageService);
  private modal = inject(NzModalService);
  private router = inject(Router);

  private http = inject(HttpService);

  masterApiPaths = new MastersApiPaths();
  globalRoutes = new RoutePaths();

  constructor() {}

  isAuthPage: boolean = true;
  breadcrumbs: Array<{ title: string; routerLink?: string }> = [];
  gOptions: Array<{
    type: 'link' | 'button';
    title: string;
    isEditIcon?: boolean;
    icon?: string | null;
    routerLink?: string | null;
    function?: () => any;
  }> = [];

  industryList: any[] = [];
  productList: any[] = [];
  geographyList: any[] = [];
  units: any[] = [];

  getUnits() {
    this.http.getApi(`units/`).subscribe({
      next: (res: any) => {
        this.units = res;
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(
          err?.error?.message ?? 'Something went wrong while fetching units',
        );
      },
    });
  }

  getIndustryList() {
    if (this.router.url?.includes(this.globalRoutes.documents)) {
      this.getDocumentIndustryList();
    } else {
      this.http.getApi(`${this.masterApiPaths.get_industry}`).subscribe({
        next: (res: any) => {
          this.industryList = res?.filter(
            (industry: any) => !industry.is_deleted,
          );
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(
            err?.error?.message ??
              'Something went wrong while fetching industry list',
          );
        },
      });
    }
  }

  getProductList() {
    if (this.router.url?.includes(this.globalRoutes.documents)) {
      this.getDocumentProductList();
    } else {
      this.http.getApi(`${this.masterApiPaths.get_products}`).subscribe({
        next: (res: any) => {
          this.productList = res?.filter((product: any) => !product.is_deleted);
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(
            err?.error?.message ??
              'Something went wrong while fetching product list',
          );
        },
      });
    }
  }

  getGeographyList() {
    if (this.router.url?.includes(this.globalRoutes.documents)) {
      this.getDocumentGeographyList();
    } else {
      this.http.getApi(`${this.masterApiPaths.get_focus_geography}`).subscribe({
        next: (res: any) => {
          this.geographyList = res?.filter(
            (geography: any) => !geography.is_deleted,
          );
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(
            err?.error?.message ??
              'Something went wrong while fetching geography list',
          );
        },
      });
    }
  }

  getDocumentProductList() {
    this.http.getApi(`pro-ind-geo/`, { list: 'products' }).subscribe({
      next: (res: any) => {
        this.productList = res?.products?.filter(
          (product: any) => !product.is_deleted,
        );
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(
          err?.error?.message ??
            'Something went wrong while fetching product list',
        );
      },
    });
  }

  getDocumentIndustryList() {
    this.http.getApi(`pro-ind-geo/`, { list: 'industries' }).subscribe({
      next: (res: any) => {
        this.industryList = res?.industries?.filter(
          (industry: any) => !industry.is_deleted,
        );
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(
          err?.error?.message ??
            'Something went wrong while fetching industry list',
        );
      },
    });
  }

  getDocumentGeographyList() {
    this.http.getApi(`pro-ind-geo/`, { list: 'geographies' }).subscribe({
      next: (res: any) => {
        this.geographyList = res?.geographies?.filter(
          (geography: any) => !geography.is_deleted,
        );
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(
          err?.error?.message ??
            'Something went wrong while fetching geography list',
        );
      },
    });
  }

  userDetails: any;
  verifyUser() {
    this.http.getApi(`verify-user/`).subscribe({
      next: (res: any) => {
        this.userDetails = res;
        // console.log(res);
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(err?.error?.message ?? 'Could not verify user');
      },
    });
  }

  postImportData(file: File, table_name: string, fn?: () => any) {
    const formData: FormData = new FormData();
    formData.append('file', file);
    formData.append('table_name', table_name);

    this.http.postApi(importDataApiPath, formData).subscribe({
      next: (res: any) => {
        this.message.success('Imported successfully');
        this.getIndustryList();
        this.getProductList();
        this.getGeographyList();
        this.modal.closeAll();

        if (fn) {
          fn();
        }
      },
      error: (error: any) => {
        console.log(error);
        this.message.error(error?.error?.message ?? 'Something went wrong');
      },
    });
  }

  getExportData(table_name: string) {
    this.http
      .getApi(exportDataApiPath, { model: table_name }, 'blob')
      .subscribe({
        next: (res: any) => {
          const url = window.URL.createObjectURL(res);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${table_name}_export.xlsx`;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          document.body.removeChild(a);
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  createTemplateCSV(modelName: string, headers: string[]) {
    const csvContent = headers.join(',') + '\n';
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${modelName}_template.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  convertDeltaToHtml(delta: any): string {
    const converter = new QuillDeltaToHtmlConverter(delta?.ops, {
      inlineStyles: true, // Optional: Use inline styles if needed
    });
    return converter.convert();
  }

  markAllFieldsAsDirtyAndTouched(
    control: AbstractControl,
    parentKey: string = '',
  ): void {
    if (control instanceof FormGroup) {
      // Iterate over each control in the FormGroup
      Object.entries(control.controls).forEach(([key, childControl]) => {
        this.markAllFieldsAsDirtyAndTouched(childControl, key);
      });
    } else if (control instanceof FormArray) {
      // Iterate over each control in the FormArray
      control.controls.forEach((childControl, index) => {
        this.markAllFieldsAsDirtyAndTouched(
          childControl,
          `${parentKey}[${index}]`,
        );
      });
    } else {
      if (control.invalid) {
        console.log('Invalid Control:', parentKey || 'Unnamed Control');
      }
      // Mark individual FormControl as dirty and touched
      control.markAsDirty();
      control.markAsTouched();
      control.updateValueAndValidity();
    }
  }
}
