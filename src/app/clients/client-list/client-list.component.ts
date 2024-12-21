import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { GlobalService } from '../../shared/services/global.service';
import { RoutePaths } from '../../shared/RoutePaths';
import { ClientRoutePaths } from '../shared/ClientRoutePaths';

@Component({
  selector: 'app-client-list',
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.scss',
})
export class ClientListComponent implements OnInit, OnDestroy {
  pageIndex: number = 1;
  pageSize: number = 30;
  totalCount: number = 0;
  isLoading: boolean = false;
  clients: any[] = [];

  gs = inject(GlobalService);
  route_path = new ClientRoutePaths();
  g_route_path = new RoutePaths();

  constructor() {}

  ngOnInit(): void {
    this.gs.breadcrumbs = [
      {
        title: 'Clients',
        routerLink: this.g_route_path.clients,
      },
    ];

    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => null,
        routerLink: this.route_path.add_client,
      },
      {
        type: 'button',
        title: '+ Add New Client ',
        routerLink:
          this.g_route_path.clients + '/' + this.route_path.add_client,
      },
    ];

    this.clients = [
      {
        id: 1,
        company_id: 'CMP-001',
        company_name: 'Company 1',
        contact_no: '9999999999',
        email: 'cmp1@example.com',
        users_count: 20,
        is_deleted: true,
        created_by: 'Admin 1',
        created_at: new Date(),
      },
      {
        id: 2,
        company_id: 'CMP-002',
        company_name: 'Company 2',
        contact_no: '9999999988',
        email: 'cmp2@example.com',
        users_count: 20,
        is_deleted: false,
        created_by: 'Admin 2',
        created_at: new Date(),
      },
      {
        id: 3,
        company_id: 'CMP-003',
        company_name: 'Company 3',
        contact_no: '9339999999',
        email: 'cmp3@example.com',
        users_count: 20,
        is_deleted: false,
        created_by: 'Admin 3',
        created_at: new Date(),
      },
      {
        id: 4,
        company_id: 'CMP-004',
        company_name: 'Company 4',
        contact_no: '9944499999',
        email: 'cmp4@example.com',
        users_count: 20,
        is_deleted: true,
        created_by: 'Admin 4',
        created_at: new Date(),
      },
    ];
  }

  onStatusChange(client: any, status: boolean) {
    console.log(client, status);
  }

  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
}
