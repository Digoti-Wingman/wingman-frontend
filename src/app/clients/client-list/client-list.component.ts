import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { GlobalService } from '../../shared/services/global.service';
import { RoutePaths } from '../../shared/RoutePaths';
import { ClientRoutePaths } from '../shared/ClientRoutePaths';

@Component({
  selector: 'app-client-list',
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.scss'
})
export class ClientListComponent implements OnInit, OnDestroy{

  pageIndex: number = 1
  pageSize: number = 30
  totalCount: number = 0
  isLoading: boolean = false
  list_data: any = [{}]

  gs = inject(GlobalService)
  route_path = new ClientRoutePaths()
  g_route_path = new RoutePaths()

  constructor() { }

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
        routerLink: this.g_route_path.clients+'/'+this.route_path.add_client,
      
      },
    ];
  }

  ngOnDestroy(): void {
    this.gs.breadcrumbs = []
    this.gs.g_options = []
  }
}
