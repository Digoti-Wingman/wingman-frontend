import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { GlobalService } from '../../shared/services/global.service';
import { RoutePaths } from '../../shared/RoutePaths';
import { ClientRoutePaths } from '../shared/ClientRoutePaths';
import { HttpService } from '../../shared/services/http.service';
import { clients } from '../shared/ClientApiPaths';
import { DeleteConfirmationComponent } from '../../shared/components/delete-confirmation/delete-confirmation.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-client-list',
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.scss',
})
export class ClientListComponent implements OnInit, OnDestroy {
  gs = inject(GlobalService);
  http = inject(HttpService);
  modal = inject(NzModalService);
  message = inject(NzMessageService);

  routePaths = new ClientRoutePaths();
  globalRoutePaths = new RoutePaths();

  pageIndex: number = 1;
  pageSize: number = 10;
  totalCount: number = 0;
  isLoading: boolean = false;
  clients: any[] = [];
  displayedClients: any[] = [];

  filterSearch: string = '';
  filterStatus: any;

  constructor() {}

  ngOnInit(): void {
    this.gs.breadcrumbs = [
      {
        title: 'Clients',
        routerLink: this.globalRoutePaths.clients,
      },
    ];
    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => null,
        routerLink: this.routePaths.add_client,
      },
      {
        type: 'button',
        title: '+ Add New Client ',
        routerLink:
          this.globalRoutePaths.clients + '/' + this.routePaths.add_client,
      },
    ];

    this.getClients();
  }

  getClients() {
    this.isLoading = true;
    this.http.getApi(`${clients}/`).subscribe({
      next: (data: any) => {
        this.clients = data;
        this.isLoading = false;
        this.onFilter();
      },
      error: (error: any) => {
        this.isLoading = false;
      },
    });
  }

  onStatusChange(client: any, status: boolean) {
    this.http
      .postApi(
        `${clients}/${client?.id}/${status ? 'active' : 'inactive'}/`,
        {},
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Status updated');
          this.getClients();
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onFilterSearch() {
    this.onFilter();
  }

  onFilter() {
    let filterClients = this.clients;

    if (this.filterStatus) {
      filterClients = filterClients.filter(
        (industry: any) =>
          industry.is_deleted === (this.filterStatus !== 'active'),
      );
    }

    if (this.filterSearch) {
      filterClients = filterClients.filter((client: any) =>
        client.company_name
          .toLowerCase()
          .includes(this.filterSearch.toLowerCase()),
      );
    }

    this.totalCount = filterClients.length;
    this.displayedClients = filterClients.slice(
      (this.pageIndex - 1) * this.pageSize,
      this.pageIndex * this.pageSize,
    );
  }

  onClickDelete(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Client',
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
    this.http.deleteApi(`${clients}/${data.id}/delete/`).subscribe({
      next: (res: any) => {
        this.message.success('Deleted successfully');
        this.getClients();
        this.modal.closeAll();
      },
      error: (error: any) => {
        this.message.error(error?.error?.message ?? 'Something went wrong');
      },
    });
  }

  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
}
