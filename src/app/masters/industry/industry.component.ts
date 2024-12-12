import { Component, inject, OnInit } from '@angular/core';
import { MastersService } from '../shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../shared/services/global.service';
import { MastersApiPaths } from '../shared/MastersAPIPaths';
import { RoutePaths } from '../../shared/RoutePaths';
import { industryRoute } from '../shared/MastersRoutePaths';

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
  protected readonly globalRoutes = new RoutePaths();
  protected readonly industryRoute = industryRoute;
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
        routerLink:  `/${this.globalRoutes.masters}/${industryRoute}`,
      },
    ];

    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => null,
        routerLink: `/${this.globalRoutes.masters}/${industryRoute}`,
      },
      {
        type: 'button',
        title: '+ Create Industry ',
        routerLink: `/${this.globalRoutes.masters}/${industryRoute}/add`,
      
      },
    ];

    this.getIndustryList();
  }

  getIndustryList(){
    this.http.getApi(this.r_api.get_industry).subscribe((res: any) => {
    if (res) {
        this.industries = res;
        this.totalCount=res.length;
       } else {
        this.message.error(res?.error)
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
