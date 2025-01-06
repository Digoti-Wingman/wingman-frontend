import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { RoutePaths } from '../../shared/RoutePaths';
import { inputAssumptionsRoute } from '../shared/MastersRoutePaths';
import { GlobalService } from '../../shared/services/global.service';
import { MastersApiPaths } from '../shared/MastersAPIPaths';
import { BehaviorSubject, debounceTime, switchMap } from 'rxjs';
import { DeleteConfirmationComponent } from '../../shared/components/delete-confirmation/delete-confirmation.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { HttpService } from '../../shared/services/http.service';
import { ImportExportComponent } from '../../shared/components/import-export/import-export.component';

@Component({
  selector: 'app-input-assumptions',
  templateUrl: './input-assumptions.component.html',
  styleUrl: './input-assumptions.component.scss',
})
export class InputAssumptionsComponent implements OnInit, OnDestroy {
  private readonly http = inject(HttpService);
  private readonly message = inject(NzMessageService);
  private readonly modal = inject(NzModalService);
  protected readonly gs = inject(GlobalService);

  protected readonly globalRoutes = new RoutePaths();
  protected readonly inputAssumptionsRoute = inputAssumptionsRoute;

  mastersApiPaths = new MastersApiPaths();

  inputAssumptions: any = [];
  displayList: any = [];
  totalCount = 0;
  pageIndex = 1;
  pageSize = 10;
  isLoading = false;

  searchSubject = new BehaviorSubject('');
  filterSearch: string = '';
  filterProduct: any[] = [];
  filterIndustry: any[] = [];
  filterGeography: any[] = [];
  filterStatus: string | undefined;

  isViewModalVisible = false;
  viewData: any = {};

  isDeleteModalVisible = false;
  deleteData: any = {};

  ngOnInit() {
    this.getLists();

    this.gs.breadcrumbs = [
      {
        title: 'Input Assumptions',
        routerLink: `/${this.globalRoutes.masters}/${inputAssumptionsRoute}`,
      },
    ];
    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => this.onClickImportExport(),
      },
      {
        type: 'button',
        title: '+ Create',
        routerLink: `/${this.globalRoutes.masters}/${inputAssumptionsRoute}/add`,
      },
    ];

    this.getInputAssumptionsList();

    // this.searchSubject
    //   .pipe(
    //     debounceTime(500),
    //     switchMap((name) => this.filterApi(name)),
    //   )
    //   .subscribe({
    //     next: (res) => {
    //       console.log(res);
    //     },
    //     error: (error) => {
    //       console.log(error);
    //     },
    //   });
  }

  getLists() {
    this.gs.getProductList();
    this.gs.getIndustryList();
    this.gs.getGeographyList();
    this.gs.getUnits();
  }

  //get input assumption list
  getInputAssumptionsList() {
    this.isLoading = true;
    this.http.getApi(this.mastersApiPaths.get_input_assumptions).subscribe(
      (res: any) => {
        this.isLoading = false;
        if (res) {
          this.inputAssumptions = res;
          this.onFilter();
        } else {
          this.message.error(res?.error);
        }
      },
      (error: any) => {
        this.isLoading = false;
        this.message.error('Something went wrong');
      },
    );
  }

  onStatusChange(id: number, status: boolean) {
    this.http
      .postApi(
        `${this.mastersApiPaths.get_input_assumptions}${id}/${status ? 'active' : 'inactive'}/`,
        {},
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Status updated successfully');
          this.getInputAssumptionsList();
        },
        error: (error: any) => {
          this.message.error('Something went wrong');
        },
      });
  }

  //show product name over pop-up
  getPopoverContent(details: any[], key: string): string {
    return details && details.length
      ? details.map((item) => item[key]).join(', ')
      : 'No details available';
  }

  filterApi(search: string) {
    return this.http.getApi('');
  }

  onFilterSearch() {
    this.searchSubject.next(this.filterSearch);
  }

  onFilter(name?: string) {
    console.log('executing filter');
    let filterAssumptions = this.inputAssumptions;

    filterAssumptions = filterAssumptions.filter((item: any) => {
      if (name) {
        return item.name.toLowerCase().includes(name.toLowerCase());
      }
      return true;
    });

    if (this.filterProduct?.length > 0) {
      filterAssumptions = filterAssumptions.filter((item: any) => {
        // Check if all `product_id`s in `this.filterProduct` exist in `item.product_details`
        const productIds =
          item.product_details?.map((product: any) => product.product_id) || [];
        return this.filterProduct.every((filterId: number) =>
          productIds.includes(filterId),
        );
      });
    }

    if (this.filterIndustry?.length > 0) {
      filterAssumptions = filterAssumptions.filter((item: any) => {
        const industryIds =
          item.industry_details?.map((industry: any) => industry.industry_id) ||
          [];
        return this.filterIndustry.every((filterId: number) =>
          industryIds.includes(filterId),
        );
      });
    }

    if (this.filterGeography?.length > 0) {
      filterAssumptions = filterAssumptions.filter((item: any) => {
        const geographyIds =
          item.geography_details?.map(
            (geography: any) => geography.geography_id,
          ) || [];
        return this.filterGeography.every((filterId: number) =>
          geographyIds.includes(filterId),
        );
      });
    }

    if (this.filterStatus) {
      filterAssumptions = filterAssumptions.filter((item: any) => {
        return item.is_deleted === (this.filterStatus !== 'active');
      });
    }

    this.totalCount = filterAssumptions.length;
    this.displayList = filterAssumptions.slice(
      (this.pageIndex - 1) * this.pageSize,
      this.pageIndex * this.pageSize,
    );
  }

  onPageChange(page: number) {
    this.pageIndex = page;
    this.onFilter(this.filterSearch);
  }

  onPageSizeChange(size: number) {
    this.pageSize = size;
    this.onFilter(this.filterSearch);
  }

  onOpenModal(type: string, data: any) {
    if (type === 'view') {
      this.viewData = { ...data };

      // this.viewData.uom = this.gs.units.find(
      //   (uom: any) => uom.id === this.viewData.uom,
      // )?.name;

      this.viewData.product = data?.product_details?.map(
        (product: any) => product.name,
      );
      this.viewData.industry = data?.industry_details?.map(
        (industry: any) => industry.name,
      );
      this.viewData.geography = data?.geography_details?.map(
        (geography: any) => geography.name,
      );

      this.isViewModalVisible = true;
    } else if (type === 'delete') {
      this.deleteData = data;
      this.isDeleteModalVisible = true;
    } else {
      this.message.error('Invalid action');
    }
  }

  onClickDelete(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Input Assumption',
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

  onDelete(data: any) {
    this.http
      .deleteApi(
        `${this.mastersApiPaths.get_input_assumptions}${data?.id}/delete/`,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully');
          this.getInputAssumptionsList();
          this.modal.closeAll();
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onModalClose() {
    this.isViewModalVisible = false;
    this.viewData = {};
    this.isDeleteModalVisible = false;
    this.deleteData = {};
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
      nzTitle: 'Import/Export Input Assumptions',
      nzWidth: 720,
      nzMaskClosable: false,
    });
  }

  onImport(file: File) {
    this.gs.postImportData(file, 'inputassumptionmaster', () =>
      this.getInputAssumptionsList(),
    );
  }

  onExport() {
    this.gs.getExportData('inputassumptionmaster');
  }

  onDownloadTemplate() {
    this.gs.createTemplateCSV('input_assumptions', [
      'Name',
      'UOM',
      'Value',
      'Industry',
      'Product',
      'Geography',
    ]);
  }

  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
}
