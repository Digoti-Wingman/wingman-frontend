import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { GlobalService } from '../../shared/services/global.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from '../../shared/services/http.service';
import { productRoute } from '../../masters/shared/MastersRoutePaths';
import { documentRoutePaths } from '../shared/DocumentRoutePaths';
import { RoutePaths } from '../../shared/RoutePaths';
import { documentsApiPaths } from '../shared/DocumentsApiPaths';
import { DeleteConfirmationComponent } from '../../shared/components/delete-confirmation/delete-confirmation.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { ActivatedRoute, Router } from '@angular/router';
import { clientAdminApiPaths } from '../../client-admin/shared/ClientAdminApiPaths';
import { clientAdminRoutePaths } from '../../client-admin/shared/ClientAdminRoutePaths';
import {Title} from '@angular/platform-browser';

@Component({
  selector: 'app-documents-list',
  templateUrl: './documents-list.component.html',
  styleUrl: './documents-list.component.scss',
})
export class DocumentsListComponent implements OnInit, OnDestroy {
  private readonly message = inject(NzMessageService);
  private readonly modal = inject(NzModalService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  protected readonly gs = inject(GlobalService);
  private readonly http = inject(HttpService);

  protected readonly globalRoutes = new RoutePaths();

  documents: any[] = [];
  isLoading: boolean = false;
  displayDocuments: any[] = [];
  filterSearch: string = '';
  filterProduct: any;
  totalCount: number = 0;
  pageIndex: number = 1;
  pageSize: number = 10;

  isClientAdmin: boolean = false;
  clientId!: number;

  ngOnInit() {
    this.title.setTitle('Documents: Wingman');
    if (this.router.url.includes(this.globalRoutes.client_admin)) {
      this.isClientAdmin = true;

      const clientId = this.gs.userDetails
        ? this.gs.userDetails.id
        : JSON.parse(<string>localStorage.getItem('userDetails'))?.id;
      this.clientId = clientId;
    }

    this.gs.breadcrumbs = [
      {
        title: 'Documents',
      },
    ];
    this.gs.gOptions = this.isClientAdmin
      ? []
      : [
          {
            title: '+ Create Document',
            type: 'button',
            routerLink: `/${this.globalRoutes.documents}/${documentRoutePaths.createDocument}`,
          },
        ];

    this.documents?.forEach((document: any) => {
      document.productList = document.product?.map(
        (product: any) => product?.name,
      );
    });

    this.getLists();
    this.onFilter();
    this.getDocumentLists();
  }

  getLists() {
    this.gs.getProductList();
  }

  getDocumentLists() {
    this.http
      .getApi(
        this.isClientAdmin
          ? `${clientAdminApiPaths.clientDocuments}/${this.clientId}/`
          : `${documentsApiPaths.documentDetails}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.documents = res?.data ?? res;
          this.documents.forEach((document: any) => {
            document.productList = document?.product?.map(
              (product: any) => product?.name,
            );
          });
          this.onFilter();
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong.');
        },
      });
  }

  onFilter() {
    let filteredData = this.documents;

    filteredData = filteredData?.filter((document: any) => {
      return (
        document?.document_name
          ?.toString()
          ?.toLowerCase()
          ?.includes(this.filterSearch?.toLowerCase()) ||
        document?.account_name
          ?.toString()
          ?.toLowerCase()
          ?.includes(this.filterSearch?.toLowerCase())
      );
    });

    if (this.filterProduct) {
      filteredData = filteredData?.filter((document: any) => {
        return document?.product
          ?.map((product: any) => product?.id)
          ?.includes(this.filterProduct);
      });
    }

    this.totalCount = filteredData?.length;
    this.displayDocuments = filteredData.slice(
      (this.pageIndex - 1) * this.pageSize,
      this.pageIndex * this.pageSize,
    );
  }

  onClickDelete(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Document',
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
      .deleteApi(`${documentsApiPaths.documentDetails}/${data?.id}/delete/`)
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully');
          this.getDocumentLists();
          this.modal.closeAll();
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onClickEdit(id: number) {
    if (this.isClientAdmin) {
      this.router.navigate([
        `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${clientAdminRoutePaths.editDocument}/${id}`,
      ], {queryParams: { tab: 5 }});
    } else {
      this.router.navigate([
        `/${this.globalRoutes.documents}/${documentRoutePaths.editDocument}/${id}`,
      ], {queryParams: { tab: 5 }});
    }
  }

  onClickView(id: number) {
    if (this.isClientAdmin) {
      this.router.navigate([
        `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${clientAdminRoutePaths.viewDocument}/${id}`,
      ], {queryParams: { tab: 5 }});
    } else {
      this.router.navigate([
        `/${this.globalRoutes.documents}/${documentRoutePaths.viewDocument}/${id}`,
      ], {queryParams: { tab: 5 }});
    }
  }

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }

  protected readonly documentRoutePaths = documentRoutePaths;
  protected readonly clientAdminRoutePaths = clientAdminRoutePaths;
}
