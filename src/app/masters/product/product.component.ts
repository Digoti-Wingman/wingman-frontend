import { Component, inject, OnInit } from '@angular/core';
import { MastersService } from '../shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../shared/services/global.service';
import { MastersApiPaths } from '../shared/MastersAPIPaths';
import { RoutePaths } from '../../shared/RoutePaths';
import { productRoute } from '../shared/MastersRoutePaths';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent implements OnInit{
  private readonly http = inject(MastersService);
  private readonly message = inject(NzMessageService);
  private readonly gs = inject(GlobalService);
  private readonly masterService=inject(MastersService)
  protected readonly globalRoutes = new RoutePaths();
  protected readonly productRoute = productRoute;
  r_api=new MastersApiPaths()
  products: any;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 2;
  isLoading = false;
  filterSearch: string = '';
  statusFilter: any;

  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: 'Product',
        routerLink: `/${this.globalRoutes.masters}/${productRoute}`,
      },
    ];

    this.gs.g_options = [
      {
        type: 'link',
        title: 'Import/Export',
        icon: 'upload',
        function: () => null,
        routerLink: '/masters/product',
      },
      {
        type: 'button',
        title: '+  Create Product',
        //routerLink: '/masters/value-driver-category/add',
      },
    ];

 
  this.getProductList();
   }
//get product list
  getProductList(){
    this.http.getApi(this.r_api.get_products).subscribe((res: any) => {
    if (res) {
        this.products = res;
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
