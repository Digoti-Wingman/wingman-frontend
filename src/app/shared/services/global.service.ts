import { inject, Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { MastersApiPaths } from '../../masters/shared/MastersAPIPaths';
import { AbstractControl, FormArray, FormGroup } from '@angular/forms';
import { exportDataApiPath, importDataApiPath } from '../global.variables';
import { NzMessageService } from 'ng-zorro-antd/message';

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
  private http = inject(HttpService);
  private message = inject(NzMessageService);

  masterApiPaths = new MastersApiPaths();

  constructor() {}

  isAuthPage: boolean = true;
  breadcrumbs: Array<{ title: string; routerLink?: string }> = [];
  g_options: Array<{
    type: 'link' | 'button';
    title: string;
    isEditIcon?: boolean;
    icon?: string | null;
    routerLink?: string | null;
    function?: () => any;
  }> = [];

  defaultFunction() {
    console.log('Hi');
  }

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
    this.http.getApi(`${this.masterApiPaths.get_industry}`).subscribe({
      next: (res: any) => {
        this.industryList = res;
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

  getProductList() {
    this.http.getApi(`${this.masterApiPaths.get_products}`).subscribe({
      next: (res: any) => {
        this.productList = res;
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

  getGeographyList() {
    this.http.getApi(`${this.masterApiPaths.get_focus_geography}`).subscribe({
      next: (res: any) => {
        this.geographyList = res;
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
        console.log(res);
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(err?.error?.message ?? 'Could not verify user');
      },
    });
  }

  postImportData(file: File, table_name: string) {
    this.http.postApi(importDataApiPath, { file, table_name }).subscribe({
      next: (res: any) => {
        this.message.success('Imported successfully');
        this.getIndustryList();
      },
      error: (error: any) => {
        console.log(error);
        this.message.error(error?.error?.message ?? 'Something went wrong');
      },
    });
  }

  getExportData(table_name: string) {
    this.http.getApi(exportDataApiPath, { model: table_name }).subscribe({
      next: (res: any) => {
        console.log(res);
      },
      error: (error: any) => {
        console.log(error);
        this.message.error(error?.error?.message ?? 'Something went wrong');
      },
    });
  }

  markAllFieldsAsDirtyAndTouched(control: AbstractControl): void {
    if (control instanceof FormGroup) {
      // Iterate over each control in the FormGroup
      Object.values(control.controls).forEach((childControl) => {
        this.markAllFieldsAsDirtyAndTouched(childControl);
      });
    } else if (control instanceof FormArray) {
      // Iterate over each control in the FormArray
      control.controls.forEach((childControl) => {
        this.markAllFieldsAsDirtyAndTouched(childControl);
      });
    } else {
      if (control.invalid) {
        console.log('Invalid Control: ', control);
      }
      // Mark individual FormControl as dirty and touched
      control.markAsDirty();
      control.markAsTouched();
      control.updateValueAndValidity();
    }
  }
}
