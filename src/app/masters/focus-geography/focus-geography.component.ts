import { Component, inject, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { MastersService } from '../shared/services/masters.service';
import { GlobalService } from '../../shared/services/global.service';
import { MastersApiPaths } from '../shared/MastersAPIPaths';
import { RoutePaths } from '../../shared/RoutePaths';
import { focusGeographyRoute } from '../shared/MastersRoutePaths';

@Component({
  selector: 'app-focus-geography',
  templateUrl: './focus-geography.component.html',
  styleUrl: './focus-geography.component.scss'
})
export class FocusGeographyComponent implements OnInit {
  private readonly http = inject(MastersService);
  private readonly message = inject(NzMessageService);
  private readonly gs = inject(GlobalService);
  protected readonly globalRoutes = new RoutePaths();
  protected readonly focusGeographyRoute = focusGeographyRoute;
  r_api=new MastersApiPaths()
  focusGeography: any;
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
        routerLink: `/${this.globalRoutes.masters}/${focusGeographyRoute}`,
      },
    ];

    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => null,
        routerLink: `/${this.globalRoutes.masters}/${focusGeographyRoute}`,
      },
      {
        type: 'button',
        title: '+ Create ',
       // routerLink: '/masters/focus-geography/add',
      },
    ];
    this.getFocusGeographyList();
  }

  //focus geography get api
  getFocusGeographyList(){
    this.http.getApi(this.r_api.get_focus_geography).subscribe((res: any) => {
    if (res) {
        this.focusGeography = res;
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
