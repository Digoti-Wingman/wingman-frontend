import { Component, inject, OnDestroy, OnInit } from '@angular/core';
// import { MastersService } from '../shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { RoutePaths } from '../../shared/RoutePaths';
import { valueDriverCategoryRoute } from '../shared/MastersRoutePaths';
import { GlobalService } from '../../shared/services/global.service';
import { HttpService } from '../../shared/services/http.service';
import { MastersApiPaths } from '../shared/MastersAPIPaths';
import { DeleteConfirmationComponent } from '../../shared/components/delete-confirmation/delete-confirmation.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { ImportExportComponent } from '../../shared/components/import-export/import-export.component';
import {Title} from '@angular/platform-browser';

@Component({
  selector: 'app-value-driver-category',
  templateUrl: './value-driver-category.component.html',
  styleUrl: './value-driver-category.component.scss',
})
export class ValueDriverCategoryComponent implements OnInit, OnDestroy {
  private readonly http = inject(HttpService);
  private readonly gs = inject(GlobalService);
  private readonly message = inject(NzMessageService);
  private readonly modal = inject(NzModalService);
  private readonly title = inject(Title);

  protected readonly globalRoutes = new RoutePaths();
  protected readonly masterApiPaths = new MastersApiPaths();

  valueDriverCategories: any;
  displayCategories: any[] = [];
  totalCount = 0;
  pageIndex = 1;
  pageSize = 10;
  isLoading = false;
  filterSearch: string = '';
  filterStatus: any;

  isDeleteModalVisible = false;
  deleteData: any = {};

  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: 'Value Driver Category',
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`,
      },
    ];
    this.gs.gOptions = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => this.onClickImportExport(),
      },
      {
        type: 'button',
        title: '+ Create Category',
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/add`,
      },
    ];

    this.title.setTitle('Value Driver Category: Wingman');
    // Api calls
    this.getValueDrivers();
  }

  // Get Value Drivers
  valueDrivers: any;
  getValueDrivers() {
    this.isLoading = true;
    this.http.getApi(`${this.masterApiPaths.valueDriverCategory}`).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.valueDrivers = res;
        this.valueDrivers.forEach((category: any) => {
          category.components = category?.components?.map(
            (component: any) => component.name,
          );
        });

        this.onFilter();
        this.totalCount = res?.length;
      },
      error: (error: any) => {
        this.isLoading = false;
        console.log(error);
        this.message.error(error?.error?.message ?? 'Something went wrong');
      },
    });
  }

  onFilterSearch() {
    this.filterSearch = this.filterSearch.trim();
    this.onFilter();
  }

  onFilter() {
    let filterCategories = this.valueDrivers;

    if (this.filterStatus) {
      filterCategories = filterCategories.filter(
        (category: any) =>
          category.is_deleted === (this.filterStatus !== 'active'),
      );
    }

    if (this.filterSearch) {
      filterCategories = filterCategories.filter((category: any) =>
        category.name.toLowerCase().includes(this.filterSearch.toLowerCase()),
      );
    }

    this.totalCount = filterCategories.length;
    this.displayCategories = filterCategories.slice(
      (this.pageIndex - 1) * this.pageSize,
      this.pageIndex * this.pageSize,
    );
  }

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

  onClickDelete(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Value Driver Category',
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
          this.modal.closeAll();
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

  onClickImportExport() {
    const modal = this.modal.create({
      nzContent: ImportExportComponent,
      nzFooter: null,
      nzData: {
        title: '',
        onImport: (file: File) => this.onImport(file),
        onExport: () => this.onExport(),
        onDownloadTemplate: () => this.onDownloadTemplate(),
        onClose: () => modal.destroy(),
        isExport: true,
      },
      nzClosable: true,
      nzCentered: true,
      nzClassName: '',
      nzTitle: 'Import/Export Value Driver Category',
      nzWidth: 720,
      nzMaskClosable: false,
    });
  }

  onImport(file: File) {
    this.gs.postImportData(file, 'valuedrivercategorymaster', () =>
      this.getValueDrivers(),
    );
  }

  onExport() {
    this.gs.getExportData('valuedrivercategorymaster');
  }

  onDownloadTemplate() {
    this.gs.createTemplateCSV('value_driver_category', ['Name', 'Product']);
  }

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
