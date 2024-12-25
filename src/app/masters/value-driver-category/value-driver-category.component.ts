import { Component, inject, OnDestroy, OnInit } from '@angular/core';
// import { MastersService } from '../shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { RoutePaths } from '../../shared/RoutePaths';
import { valueDriverCategoryRoute } from '../shared/MastersRoutePaths';
import { GlobalService } from '../../shared/services/global.service';
import { HttpService } from '../../shared/services/http.service';
import { MastersApiPaths } from '../shared/MastersAPIPaths';

@Component({
  selector: 'app-value-driver-category',
  templateUrl: './value-driver-category.component.html',
  styleUrl: './value-driver-category.component.scss',
})
export class ValueDriverCategoryComponent implements OnInit, OnDestroy {
  private readonly http = inject(HttpService);
  private readonly gs = inject(GlobalService);
  private readonly message = inject(NzMessageService);

  protected readonly globalRoutes = new RoutePaths();
  protected readonly masterApiPaths = new MastersApiPaths();

  valueDriverCategories: any;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 2;
  isLoading = false;
  filterSearch: string = '';
  statusFilter: any;

  isDeleteModalVisible = false;
  deleteData: any = {};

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

    // Api calls
    this.getValueDrivers();
  }

  // Get Value Drivers
  valueDrivers: any;
  getValueDrivers() {
    this.http.getApi(`${this.masterApiPaths.valueDriverCategory}`).subscribe({
      next: (res: any) => {
        this.valueDrivers = res;
        this.valueDrivers.forEach((category: any) => {
          category.components = category?.components?.map(
            (component: any) => component.name,
          );
        });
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

  // Change Status
  onChangeStatus(valueDriverCategory: any, status: boolean) {
    this.http
      .postApi(
        `${this.masterApiPaths.valueDriverCategory}/${valueDriverCategory?.id}/${status ? 'active' : 'inactive'}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Status updated successfully.');
          console.log(res);
        },
        error: (error: any) => {
          console.log(error);
        },
      });
  }

  onOpenModal(type: string, data: any) {
    if (type === 'delete') {
      this.deleteData = data;
      this.isDeleteModalVisible = true;
    } else {
      this.message.error('Invalid action');
    }
  }

  // Delete Value Driver Category
  onDelete(valueDriverCategory: any) {
    this.http
      .deleteApi(
        `${this.masterApiPaths.valueDriverCategory}/${valueDriverCategory?.id}/delete/`,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully.');
          this.getValueDrivers();
          this.onModalClose();
        },
        error: (error: any) => {
          console.log(error);
        },
      });
  }

  onModalClose() {
    this.deleteData = {};
    this.isDeleteModalVisible = false;
  }

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
