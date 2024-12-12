import { Component, inject, OnInit } from '@angular/core';
import { MastersService } from '../shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { RoutePaths } from '../../shared/RoutePaths';
import { inputAssumptionsRoute } from '../shared/MastersRoutePaths';
import { GlobalService } from '../../shared/services/global.service';
import { MastersApiPaths } from '../shared/MastersAPIPaths';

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
  r_api=new MastersApiPaths()
  inputAssumptions: any=[];
  productDetails:any=[]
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
        routerLink: `/${this.globalRoutes.masters}/${inputAssumptionsRoute}`,
      },
    ];

    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => null,
        routerLink: `/${this.globalRoutes.masters}/${inputAssumptionsRoute}`,
      },
      {
        type: 'button',
        title: '+ Create',
        routerLink:  `/${this.globalRoutes.masters}/${inputAssumptionsRoute}/add`,
      },
    ];
   this. getInputAssumptionsList();
  
   
  }
 
  //get input assumption list
  getInputAssumptionsList(){
    this.http.getApi(this.r_api.get_input_assumptions).subscribe((res: any) => {
    if (res) {
        this.inputAssumptions = res;
        console.log('Fetched Input Assumptions:', this.inputAssumptions); 
        this.totalCount=res.length;
       } else {
        this.message.error(res?.error)
      }
    }, (error: any) => {
      
      this.message.error('Something went wrong')
    })
  
  }

  //show product name over pop-up
  getPopoverContent(details: any[], key: string): string {
    return details && details.length
      ? details.map(item => item[key]).join(', ')
      : 'No details available';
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
