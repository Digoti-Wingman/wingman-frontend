import { Component, inject, OnDestroy, OnInit } from '@angular/core';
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
export class ValueDriverCategoryComponent implements OnInit, OnDestroy {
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

    this.getValueDrivers();
  }

  valueDrivers: any;
  getValueDrivers() {
    this.http.getApi('api/value-driver-categories/').subscribe({
      next: (res: any) => {
        this.valueDrivers = res;
        this.totalCount = res?.length;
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

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
