import { Component, inject, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { MastersService } from '../shared/services/masters.service';
import { GlobalService } from '../../shared/services/global.service';

@Component({
  selector: 'app-focus-geography',
  templateUrl: './focus-geography.component.html',
  styleUrl: './focus-geography.component.scss'
})
export class FocusGeographyComponent implements OnInit {
  private readonly http = inject(MastersService);
  private readonly message = inject(NzMessageService);
  private readonly gs = inject(GlobalService);

  industries: any;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 2;
  isLoading = false;
  filterSearch: string = '';
  statusFilter: any;

  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: 'Geography',
        routerLink: '/masters/focus-geography',
      },
    ];

    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => null,
        routerLink: '/masters/focus-geography',
      },
      {
        type: 'button',
        title: '+ Create ',
       // routerLink: '/masters/focus-geography/add',
      },
    ];
    this.industries = [
      {
        id: 'PRD001',
        name: 'John Doe',
        createdAt: new Date(),
        createdBy: 'Aditya',
        status: true,
      },
      {
        id: 'PRD002',
        name: 'John Doe 2',
        createdAt: new Date(),
        createdBy: 'Raj',
        status: false,
      },
      {
        id: 'PRD003',
        name: 'John Doe 3',
        createdAt: new Date(),
        createdBy: 'Aditya 3',
        status: false,
      },
      {
        id: 'PRD004',
        name: 'John Doe 4',
        createdAt: new Date(),
        createdBy: 'Aditya 4',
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
