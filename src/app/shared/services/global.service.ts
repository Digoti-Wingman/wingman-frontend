import { inject, Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { MastersApiPaths } from '../../masters/shared/MastersAPIPaths';
import { AbstractControl, FormArray, FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
  private http = inject(HttpService);
  masterApiPaths = new MastersApiPaths();

  constructor() {}

  isAuthPage: boolean = true;
  breadcrumbs: Array<{ title: string; routerLink?: string }> = [
    // {
    //     title: 'Value Driver Category',
    //     routerLink: '/masters/value-driver-category',
    // },
    // {
    //     title: 'Create',
    //     routerLink: '/masters/value-driver-category/add',
    // }
  ];
  g_options: Array<{
    type: 'link' | 'button';
    title: string;
    isEditIcon?: boolean;
    icon?: string | null;
    routerLink?: string | null;
    function?: () => any;
  }> = [
    // {
    //     title: 'Import',
    //     routerLink: '/masters/value-driver-category',
    //     type: 'link',
    //     icon: 'upload',
    //     function: this.defaultFunction.bind(this)
    // },
    // {
    //     title: 'Button',
    //     routerLink: '/masters/value-driver-category',
    //     type: 'button',
    //     icon: null,
    //     function: this.defaultFunction.bind(this)
    // },
  ];

  defaultFunction() {
    console.log('Hi');
  }

  industryList: any[] = [];
  productList: any[] = [];
  geographyList: any[] = [];

  getIndustryList() {
    this.http.getApi(`${this.masterApiPaths.get_industry}`).subscribe({
      next: (res: any) => {
        this.industryList = res;
      },
      error: (err: any) => {
        console.log(err);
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
