import { Component, inject, OnInit } from '@angular/core';
import { MastersService } from '../shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../shared/services/global.service';
import { MastersApiPaths } from '../shared/MastersAPIPaths';

@Component({
  selector: 'app-industry',
  templateUrl: './industry.component.html',
  styleUrl: './industry.component.scss',
})
export class IndustryComponent implements OnInit {
  private readonly http = inject(MastersService);
  private readonly message = inject(NzMessageService);
  private readonly gs = inject(GlobalService);
  private readonly masterService=inject(MastersService)
  r_api=new MastersApiPaths()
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
        title: 'Industry',
        routerLink: '/masters/industry',
      },
    ];

    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => null,
        routerLink: '/masters/industry',
      },
      {
        type: 'button',
        title: '+ Create Industry ',
        routerLink: '/masters/industry/add',
      
      },
    ];
    this.industries = [
      {
        id: 1,
        name: 'John Doe',
        createdAt: new Date(),
        createdBy: 'Aditya',
        status: true,
      },
      {
        id: 2,
        name: 'John Doe 2',
        createdAt: new Date(),
        createdBy: 'Raj',
        status: false,
      },
      {
        id: 3,
        name: 'John Doe 3',
        createdAt: new Date(),
        createdBy: 'Aditya 3',
        status: false,
      },
      {
        id: 4,
        name: 'John Doe 4',
        createdAt: new Date(),
        createdBy: 'Aditya 4',
        status: true,
      },
    ];
    this.totalCount = this.industries.length;

    this.getIndustryList();
  }

  getIndustryList(){
    this.http.getApi(this.r_api.get_industry).subscribe((res: any) => {
    
      if (res?.success) {
        this.industries = res;
        console.log( this.industries,` this.industries`)
       
      } else {
       
      }
    }, (error: any) => {
      
      this.message.error('Something went wrong')
    })
  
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
