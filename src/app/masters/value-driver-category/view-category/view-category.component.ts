import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import { RoutePaths } from '../../../shared/RoutePaths';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../../shared/services/global.service';
import { HttpService } from '../../../shared/services/http.service';
import { MastersApiPaths } from '../../shared/MastersAPIPaths';
import {Title} from '@angular/platform-browser';

@Component({
  selector: 'app-view-category',
  templateUrl: './view-category.component.html',
  styleUrl: './view-category.component.scss',
})
export class ViewCategoryComponent implements OnInit, OnDestroy {
  protected readonly route = inject(ActivatedRoute);
  protected readonly router = inject(Router);
  protected readonly message = inject(NzMessageService);
  protected readonly gs = inject(GlobalService);
  protected readonly http = inject(HttpService);
  protected readonly title = inject(Title);

  protected readonly globalRoutes = new RoutePaths();
  protected readonly masterApiPaths = new MastersApiPaths();

  categoryId!: number;

  ngOnInit() {
    const id = this.route.snapshot.params['category-id'];
    if (isNaN(+id)) {
      this.message.error('Invalid ID');

      this.router.navigate([
        '/',
        this.globalRoutes.masters,
        valueDriverCategoryRoute,
      ]);

      return;
    }

    this.categoryId = +id;

    this.getValueDriverCategoryDetails();

    this.gs.breadcrumbs = [
      {
        title: 'Value Driver Category',
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`,
      },
      {
        title: '-',
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`,
      },
      {
        title: 'View',
        // routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
      },
    ];
    this.gs.gOptions = [
      {
        type: 'button',
        title: 'Edit Value Driver',
        isEditIcon: true,
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/edit/${this.categoryId}`,
      },
    ];
    this.title.setTitle('View Value Driver Category: Wingman');
  }

  valueDriverDetails: any;
  getValueDriverCategoryDetails() {
    this.http
      .getApi(`${this.masterApiPaths.valueDriverCategory}/${this.categoryId}/`)
      .subscribe({
        next: (res: any) => {
          this.valueDriverDetails = res?.data;

          this.gs.breadcrumbs[1].title = res?.data?.name;

          this.valueDriverDetails.industries = res?.data?.industry_details
            ? res?.data?.industry_details?.map((industry: any) => industry.name)
            : [];
          this.valueDriverDetails.geographies = res?.data?.geography_details
            ? res?.data?.geography_details?.map(
                (geography: any) => geography.name,
              )
            : [];
          this.valueDriverDetails.products = res?.data?.product_details
            ? res?.data?.product_details?.map((product: any) => product.name)
            : [];

          this.valueDriverDetails?.components?.forEach((component: any) => {
            component.annual_benefit =
              component?.vdcmc_subcomponents?.filter(
                (subcomponent: any) => subcomponent?.temporary_id === 'PAB',
              )[0] ?? undefined;
            component.improvement =
              component?.vdcmc_subcomponents?.filter(
                (subcomponent: any) => subcomponent?.temporary_id === 'IM',
              )[0] ?? undefined;
          });
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong.');
        },
      });
  }

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
