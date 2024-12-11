import { Component, OnInit } from '@angular/core';
import { MastersService } from '../masters/shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../shared/services/global.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrl: './team.component.scss'
})
export class TeamComponent implements OnInit{
  constructor(
    private readonly http: MastersService,
    private readonly message: NzMessageService,
    private readonly gs: GlobalService,
   
    
  ) {}
 
  industries: any;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 2;
  isLoading = false;
  filterSearch: string = '';
  statusFilter: any;
  isVisible = false;

  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: 'Team',
        routerLink: '/masters/teams',
      },
    ];

    this.gs.g_options = [
     
      {
        type: 'button',
        title: '+ Create ',
       // routerLink: '/masters/focus-geography/add',
       function: () => this.showModal(),
      },
    ];
    this.industries = [
      {
        id: `#ggg`,
        name: 'Ahaan Pathare',
        designation:`Ass. Manager`,
        usertype:`Superuser`,
        contact:`7984585773`,
        email:`xyz@gmail.com`,
        status: true,
      },
      {
        id: `#ggg`,
        name: 'Akshat Hasan',
        designation:`Ass. Manager`,
        usertype:`Superuser`,
        contact:`7984585773`,
        email:`xyz@gmail.com`,
        status: true,
      },
      {
        id: `#ggg`,
        name: 'Ahaan Pathare',
        designation:`Ass. Manager`,
        usertype:`Superuser`,
        contact:`7984585773`,
        email:`xyz@gmail.com`,
        status: true,
      },
      {
        id: `#ggg`,
        name: 'Ahaan Pathare',
        designation:`Ass. Manager`,
        usertype:`Superuser`,
        contact:`7984585773`,
        email:`xyz@gmail.com`,
        status: true,
      },
    ];
    this.totalCount = this.industries.length;
  }

  onFilterSearch() {}

  onFilterStatus() {}

  editIndustry(industry: any) {}

  onChangeStatus(industry: any, status: boolean) {}

   // Show modal
   showModal(): void {
    this.isVisible = true;
  }

  // Hide modal and reset form
  handleCancel(): void {
    this.isVisible = false;
  }
  onSubmit(){
    
  }
  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.g_options=[];
  
   }
 
}
