import { Component, inject } from '@angular/core';
import { MastersService } from '../shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-input-assumptions',
  templateUrl: './input-assumptions.component.html',
  styleUrl: './input-assumptions.component.scss'
})
export class InputAssumptionsComponent {
  private readonly http = inject(MastersService);
  private readonly message = inject(NzMessageService);

  industries: any;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 2;
  isLoading = false;
  filterSearch: string = '';
  statusFilter: any;

  ngOnInit() {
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
}
