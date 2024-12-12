import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
  constructor() {}

  isAuth: boolean = true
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
}
