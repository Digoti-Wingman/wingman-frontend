import { Component, inject } from '@angular/core';
import { MastersService } from '../shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent {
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
}
