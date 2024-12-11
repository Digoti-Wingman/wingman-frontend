import { Component, inject, OnInit } from '@angular/core';
import { MastersService } from '../shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { RoutePaths } from '../../shared/RoutePaths';
import { valueDriverCategoryRoute } from '../shared/MastersRoutePaths';
import { GlobalService } from '../../shared/services/global.service';

@Component({
  selector: 'app-value-driver-category',
  templateUrl: './value-driver-category.component.html',
  styleUrl: './value-driver-category.component.scss',
})
export class ValueDriverCategoryComponent implements OnInit {
  private readonly http = inject(MastersService);
  private readonly gs = inject(GlobalService);
  private readonly message = inject(NzMessageService);

  protected readonly globalRoutes = new RoutePaths();

  valueDriverCategories: any;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 2;
  isLoading = false;
  filterSearch: string = '';
  statusFilter: any;

  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: 'Value Driver Category',
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`,
      },
    ];

    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => null,
        routerLink: undefined,
      },
      {
        type: 'button',
        title: '+ Create Value Driver',
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/add`,
      },
    ];

    this.valueDriverCategories = [
      {
        id: 1,
        name: 'John Doe',
        components: ['Comp 1', 'Comp 2', 'Comp 3'],
        createdAt: new Date(),
        createdBy: 'Aditya',
        status: true,
      },
      {
        id: 2,
        name: 'John Doe 2',
        components: ['Comp 1', 'Comp 2', 'Comp 3', 'Comp 4'],
        createdAt: new Date(),
        createdBy: 'Raj',
        status: false,
      },
      {
        id: 3,
        name: 'John Doe 3',
        components: ['Comp 1'],
        createdAt: new Date(),
        createdBy: 'Aditya 3',
        status: false,
      },
      {
        id: 4,
        name: 'John Doe 4',
        components: [],
        createdAt: new Date(),
        createdBy: 'Aditya 4',
        status: true,
      },
      {
        id: 5,
        name: 'John Doe 5',
        components: ['Comp 1', 'Comp 2'],
        createdAt: new Date(),
        createdBy: 'Aditya 5',
        status: false,
      },
    ];
    this.totalCount = this.valueDriverCategories.length;

    this.getValueDrivers();
  }

  valueDrivers: any;
  getValueDrivers() {
    this.http.getApi('api/value-driver-categories/').subscribe({
      next: (res: any) => {
        this.valueDrivers = res;
      },
      error: (error: any) => {
        console.log(error);
        this.message.error(error?.error?.message ?? 'Something went wrong');
      },
    });
  }

  onFilterSearch() {}

  onFilterStatus() {}

  editValueDriverCategory(valueDriverCategory: any) {}

  onChangeStatus(valueDriverCategory: any, status: boolean) {}

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
