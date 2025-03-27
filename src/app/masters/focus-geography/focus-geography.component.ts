import { Component, inject, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { MastersService } from '../shared/services/masters.service';
import { GlobalService } from '../../shared/services/global.service';
import { MastersApiPaths } from '../shared/MastersAPIPaths';
import { RoutePaths } from '../../shared/RoutePaths';
import { focusGeographyRoute } from '../shared/MastersRoutePaths';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpService } from '../../shared/services/http.service';
import { DeleteConfirmationComponent } from '../../shared/components/delete-confirmation/delete-confirmation.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { ImportExportComponent } from '../../shared/components/import-export/import-export.component';
import {Title} from '@angular/platform-browser';

@Component({
  selector: 'app-focus-geography',
  templateUrl: './focus-geography.component.html',
  styleUrl: './focus-geography.component.scss',
})
export class FocusGeographyComponent implements OnInit {
  private readonly http = inject(HttpService);
  private readonly message = inject(NzMessageService);
  private readonly modal = inject(NzModalService);
  private readonly gs = inject(GlobalService);
  private readonly fb = inject(FormBuilder);
  private readonly title = inject(Title);

  protected readonly globalRoutes = new RoutePaths();
  protected readonly focusGeographyRoute = focusGeographyRoute;
  masterApiPaths = new MastersApiPaths();

  focusGeography: any;
  displayGeography: any;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 10;
  isLoading = false;
  filterSearch: string = '';
  filterStatus: any;

  isViewModalVisible = false;
  viewData: any = {};

  isAddEditModalVisible = false;
  isEdit = false;
  addEditForm!: FormGroup;
  addEditData: any = {};

  isDeleteModalVisible = false;
  deleteData: any = {};

  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: 'Geography',
        routerLink: `/${this.globalRoutes.masters}/${focusGeographyRoute}`,
      },
    ];

    this.gs.gOptions = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => this.onClickImportExport(),
        routerLink: `/${this.globalRoutes.masters}/${focusGeographyRoute}`,
      },
      {
        type: 'button',
        title: '+ Create ',
        function: () => this.onOpenModal('add', {}),
      },
    ];

    this.title.setTitle('Focus Geography: Wingman');
    this.getFocusGeographyList();
  }

  //focus geography get api
  getFocusGeographyList() {
    this.isLoading = true;
    this.http.getApi(this.masterApiPaths.get_focus_geography).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        if (res) {
          this.focusGeography = res;
          this.onFilter();
        } else {
          this.message.error(res?.error);
        }
      },
      error: (error: any) => {
        this.isLoading = false;
        this.message.error('Something went wrong');
      },
    });
  }

  onFilterSearch() {
    this.onFilter();
  }

  onFilter() {
    let filterGeography = this.focusGeography;

    if (this.filterStatus) {
      filterGeography = filterGeography.filter(
        (industry: any) =>
          industry.is_deleted === (this.filterStatus !== 'active'),
      );
    }

    if (this.filterSearch) {
      filterGeography = filterGeography.filter((industry: any) =>
        industry.name.toLowerCase().includes(this.filterSearch.toLowerCase()),
      );
    }

    this.totalCount = filterGeography.length;
    this.displayGeography = filterGeography.slice(
      (this.pageIndex - 1) * this.pageSize,
      this.pageIndex * this.pageSize,
    );
  }

  onOpenModal(type: string, data: any) {
    if (type === 'view') {
      this.viewData = data;

      this.isViewModalVisible = true;
    } else if (type === 'add') {
      this.isEdit = false;
      this.addEditForm = this.createForm();
      this.isAddEditModalVisible = true;
    } else if (type === 'edit') {
      this.isEdit = true;
      this.addEditData = data;
      this.addEditForm = this.createForm(data);
      this.isAddEditModalVisible = true;
    } else if (type === 'delete') {
      this.deleteData = data;
      this.isDeleteModalVisible = true;
    } else {
      this.message.error('Invalid action');
    }
  }

  createForm(data?: any) {
    return this.fb.group({
      name: [data?.name ?? undefined, [Validators.required]],
      status: [!data?.is_deleted ?? true],
    });
  }

  onSubmitForm() {
    if (this.addEditForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    const data: any = this.addEditForm.value;
    data['is_deleted'] = !data.status;
    delete data.status;

    if (this.isEdit) {
      this.http
        .putApi(
          `${this.masterApiPaths.get_focus_geography}${this.addEditData.id}/update/`,
          data,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success('Edited successfully');
            this.getFocusGeographyList();
            this.onModalClose();
          },
          error: (error: any) => {
            this.message.error('Something went wrong');
          },
        });
    } else {
      this.http
        .postApi(this.masterApiPaths.get_focus_geography, data)
        .subscribe({
          next: (res: any) => {
            this.message.success('Created successfully');
            this.getFocusGeographyList();
            this.onModalClose();
          },
          error: (error: any) => {
            this.message.error('Something went wrong');
          },
        });
    }
  }

  onClickDelete(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Geography',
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

  onDelete(geography: any) {
    this.http
      .deleteApi(
        `${this.masterApiPaths.get_focus_geography}${geography.id}/delete/`,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully');
          this.getFocusGeographyList();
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
    this.isAddEditModalVisible = false;
    this.addEditData = {};
    this.isEdit = false;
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
      nzTitle: 'Import/Export Geography',
      nzWidth: 720,
      nzMaskClosable: false,
    });
  }

  onImport(file: File) {
    this.gs.postImportData(file, 'geography');
  }

  onExport() {
    this.gs.getExportData('geography');
  }

  onDownloadTemplate() {
    this.gs.createTemplateCSV('geography', ['Name']);
  }

  onChangeStatus(industry: any, status: boolean) {
    this.http
      .postApi(
        `${this.masterApiPaths.get_focus_geography}${industry.id}/${status ? 'active' : 'inactive'}/`,
        {},
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Status updated successfully');
          this.getFocusGeographyList();
        },
        error: (error: any) => {
          this.message.error('Something went wrong');
        },
      });
  }

  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }
}
