import { Component, inject, OnInit } from '@angular/core';
import { MastersService } from '../shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { RoutePaths } from '../../shared/RoutePaths';
import { inputAssumptionsRoute } from '../shared/MastersRoutePaths';
import { GlobalService } from '../../shared/services/global.service';

@Component({
  selector: 'app-input-assumptions',
  templateUrl: './input-assumptions.component.html',
  styleUrl: './input-assumptions.component.scss'
})
export class InputAssumptionsComponent implements OnInit {
  private readonly http = inject(MastersService);
  private readonly message = inject(NzMessageService);
  protected readonly globalRoutes = new RoutePaths();
  protected readonly inputAssumptionsRoute = inputAssumptionsRoute;
  private readonly gs = inject(GlobalService);
  industries: any;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 2;
  isLoading = false;
  filterSearch: string = '';
  statusFilter: any;
  products = ['CRM', 'HRMS', 'APP'];
  industrie = ['Manufacturing', 'Telecommunication', 'Banking & Investment',`Healthcare`];
  geographies = ['USA', 'Europe', 'Asia'];

  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: 'Input Assumptions',
        routerLink: '/masters/input-assumptions',
      },
    ];

    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => null,
        routerLink: '/masters/input-assumptions',
      },
      {
        type: 'button',
        title: '+ Create',
        routerLink: '/masters/input-assumptions/add',
      },
    ];
    this.industries = [
      {
        id: 'GEO112',
        name: 'Average revenue per upsell',
        uom:'$',
        value:'450',
        product:'4',
        category:'3',
        focus_geography:'3',
        createdAt: new Date(),
        createdBy: 'Aditya',
        status: true,
      },
      {
        id: 'GEO112',
        name: 'Average revenue per upsell',
        uom:'$',
        value:'450',
        product:'4',
        category:'3',
        focus_geography:'3',
        createdAt: new Date(),
        createdBy: 'Aditya',
        status: true,
      },
      {
        id: 'GEO112',
        name: 'Average revenue per upsell',
        uom:'$',
        value:'450',
        product:'4',
        category:'3',
        focus_geography:'3',
        createdAt: new Date(),
        createdBy: 'Aditya',
        status: true,
      },
      {
        id: 'GEO112',
        name: 'Average revenue per upsell',
        uom:'$',
        value:'450',
        product:'4',
        category:'3',
        focus_geography:'3',
        createdAt: new Date(),
        createdBy: 'Aditya',
        status: true,
      },
    ];
    this.totalCount = this.industries.length;
  }

  onFilterSearch() {}

  onFilterStatus() {}

  editIndustry(industry: any) {}

  onChangeStatus(industry: any, status: boolean) {}
  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.g_options=[];
  
   }
}
