import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { QuillDeltaToHtmlConverter } from 'quill-delta-to-html';

import { RoutePaths } from '../../../shared/RoutePaths';
import { GlobalService } from '../../../shared/services/global.service';
import { MastersApiPaths } from '../../shared/MastersAPIPaths';
import { HttpService } from '../../../shared/services/http.service';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import { ClientRoutePaths } from '../../../clients/shared/ClientRoutePaths';
import {
  clientCategoryComponent,
  clients,
} from '../../../clients/shared/ClientApiPaths';

interface Metric {
  id: string;
  name: string;
  values: Array<{ title: string; uom: string; value: number }>;
}

@Component({
  selector: 'app-view-category-sub-component',
  templateUrl: './view-category-sub-component.component.html',
  styleUrl: './view-category-sub-component.component.scss',
})
export class ViewCategorySubComponentComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly gs = inject(GlobalService);
  private readonly http = inject(HttpService);
  private readonly message = inject(NzMessageService);

  globalRoutes = new RoutePaths();
  private readonly masterApiPaths = new MastersApiPaths();
  protected readonly clientRoutePaths = new ClientRoutePaths();

  categoryName: string = '';
  categoryId!: number;
  subCategoryName: string = '';
  subCategoryId!: number;

  isClientView: boolean = false;
  clientId!: number;
  clientDetails: any;

  selectedPhase!: number;
  selectedPhaseArray: any[] = [];

  ngOnInit() {
    this.route.params.subscribe((route) => {
      if (this.router.url.includes(this.clientRoutePaths.viewComponent)) {
        if (isNaN(+route['id']) || isNaN(+route['component-id'])) {
          this.router.navigate(['/', this.globalRoutes.clients]);
          return;
        }

        this.isClientView = true;
        this.clientId = +route['id'];
        this.subCategoryId = +route['component-id'];

        this.gs.breadcrumbs = [
          {
            title: 'Clients',
            routerLink: `/${this.globalRoutes.clients}/`,
          },
          {
            title: this.categoryName,
            routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/view/${this.categoryId}`,
          },
          {
            title: this.subCategoryName,
            routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/view/${this.subCategoryId}`,
          },
          {
            title: 'View',
          },
        ];
        this.gs.gOptions = [
          {
            type: 'button',
            title: 'Edit Component',
            isEditIcon: true,
            routerLink: !this.isClientView
              ? `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/edit/${this.subCategoryId}`
              : `/${this.globalRoutes.clients}/${this.clientRoutePaths.editClient}/${this.clientId}/${this.clientRoutePaths.editComponent}/${this.subCategoryId}`,
          },
        ];

        console.log(
          `/${this.globalRoutes.clients}/${this.clientRoutePaths.editClient}/${this.clientId}/${this.clientRoutePaths.editComponent}/${this.subCategoryId}`,
        );

        this.getClientDetails();
        this.getClientComponentDetails();
        return;
      }

      if (isNaN(+route['category-id']) || isNaN(+route['sub-category-id'])) {
        this.router.navigate([
          '/',
          this.globalRoutes.masters,
          valueDriverCategoryRoute,
        ]);
        return;
      }

      this.categoryId = +route['category-id'];
      this.subCategoryId = +route['sub-category-id'];
      this.getCategoryComponentDetails();
      this.getValueDriverCategoryDetails();

      this.categoryName = 'Operational Efficiency';
      this.subCategoryName = 'Rationalize Existing Systems';

      this.gs.breadcrumbs = [
        {
          title: 'Value Driver Category',
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`,
        },
        {
          title: this.categoryName,
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/view/${this.categoryId}`,
        },
        {
          title: this.subCategoryName,
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/view/${this.subCategoryId}`,
        },
        {
          title: 'View',
        },
      ];
      this.gs.gOptions = [
        {
          type: 'button',
          title: 'Edit Sub Component',
          isEditIcon: true,
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/edit/${this.subCategoryId}`,
        },
      ];
    });

    // this.getLists();
    this.onChangePhase(7);
  }

  valueDriverComponentDetails: any;
  industries: any[] = [];
  geographies: any[] = [];
  baselineAssumptions: any[] = [];
  improvementAssumptions: any[] = [];
  benefitAssumptions: any[] = [];
  phasingAssumptions: any[] = [];
  phasingConfiguration: any;
  phases: any[] = [];
  annualBenefit: any;
  getCategoryComponentDetails() {
    this.http
      .getApi(
        `${this.masterApiPaths.valueDriverCategoryComponent}/${this.subCategoryId}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.valueDriverComponentDetails = res?.data;
          this.gs.breadcrumbs[2].title = res?.data?.name;

          this.valueDriverComponentDetails.challenge_details =
            this.convertDeltaToHtml(res?.data?.challenges);

          this.valueDriverComponentDetails.solution_details =
            this.convertDeltaToHtml(res?.data?.solution_benefit);

          this.industries = res?.data?.industry?.map(
            (industry: any) => industry?.name,
          );

          this.geographies = res?.data?.geography?.map(
            (geography: any) => geography?.name,
          );

          this.baselineAssumptions = this.sortByName(
            res?.data?.vdcmc_subcomponents?.filter(
              (assumption: any) => assumption?.section_heading == 'baseline',
            ),
          );

          this.improvementAssumptions = res?.data?.vdcmc_subcomponents?.filter(
            (assumption: any) => assumption?.section_heading === 'improvement',
          );

          this.benefitAssumptions = res?.data?.vdcmc_subcomponents?.filter(
            (assumption: any) => assumption?.section_heading === 'benefit',
          );

          this.phasingAssumptions = res?.data?.vdcmc_subcomponents?.filter(
            (assumption: any) => assumption?.section_heading === 'phasing',
          );

          const configIndex = this.phasingAssumptions?.findIndex(
            (phasing: any) => {
              return phasing?.temporary_id == 'PC';
            },
          );

          this.phasingConfiguration = this.phasingAssumptions[configIndex];
          this.phasingAssumptions.splice(configIndex, 1);

          this.annualBenefit = this.phasingAssumptions?.find((phasing: any) => {
            return phasing?.temporary_id == 'PAB';
          });

          this.phases = this.phasingAssumptions?.filter((phasing: any) => {
            return (
              phasing?.temporary_id != 'PC' && phasing?.temporary_id != 'PAB'
            );
          });
        },
        error: (error: any) => {
          console.log(error);
        },
      });
  }

  valueDriverDetails: any;
  getValueDriverCategoryDetails() {
    this.http
      .getApi(`${this.masterApiPaths.valueDriverCategory}/${this.categoryId}/`)
      .subscribe({
        next: (res: any) => {
          this.valueDriverDetails = res?.data;

          this.gs.breadcrumbs[1].title = res?.data?.name;
        },
        error: (error: any) => {
          console.log(error);
        },
      });
  }

  getClientDetails() {
    this.http.getApi(`${clients}/${this.clientId}/`).subscribe({
      next: (res: any) => {
        this.clientDetails = res;

        this.gs.breadcrumbs[1].title = res?.company_name;
      },
      error: (error: any) => {
        console.log(error);
        this.message.error(error?.error?.message ?? 'Something went wrong');
      },
    });
  }

  getClientComponentDetails() {
    this.http
      .getApi(
        `${clientCategoryComponent}/${this.clientId}/${this.subCategoryId}/`,
      )
      .subscribe({
        next: (res: any) => {
          res.data = res;
          this.valueDriverComponentDetails = res?.data;
          this.gs.breadcrumbs[2].title = res?.data?.name;

          this.valueDriverComponentDetails.challenge_details =
            this.convertDeltaToHtml(res?.data?.challenges);

          this.valueDriverComponentDetails.solution_details =
            this.convertDeltaToHtml(res?.data?.solution_benefit);

          this.industries = res?.data?.industry?.map(
            (industry: any) => industry?.name,
          );

          this.geographies = res?.data?.geography?.map(
            (geography: any) => geography?.name,
          );

          this.baselineAssumptions = this.sortByName(
            res?.data?.client_vdcmc_subcomponents?.filter(
              (assumption: any) => assumption?.section_heading == 'baseline',
            ),
          );

          this.improvementAssumptions =
            res?.data?.client_vdcmc_subcomponents?.filter(
              (assumption: any) =>
                assumption?.section_heading === 'improvement',
            );

          this.benefitAssumptions =
            res?.data?.client_vdcmc_subcomponents?.filter(
              (assumption: any) => assumption?.section_heading === 'benefit',
            );

          this.phasingAssumptions =
            res?.data?.client_vdcmc_subcomponents?.filter(
              (assumption: any) => assumption?.section_heading === 'phasing',
            );

          const configIndex = this.phasingAssumptions?.findIndex(
            (phasing: any) => {
              return phasing?.temporary_id == 'PC';
            },
          );

          this.phasingConfiguration = this.phasingAssumptions[configIndex];
          this.phasingAssumptions.splice(configIndex, 1);

          this.annualBenefit = this.phasingAssumptions?.find((phasing: any) => {
            return phasing?.temporary_id == 'PAB';
          });

          this.phases = this.phasingAssumptions?.filter((phasing: any) => {
            return (
              phasing?.temporary_id != 'PC' && phasing?.temporary_id != 'PAB'
            );
          });
        },
        error: (error: any) => {
          console.log(error);
        },
      });
  }

  getLists() {
    this.gs.getIndustryList();
    this.gs.getProductList();
    this.gs.getGeographyList();
  }

  onChangePhase(phase: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7) {
    this.selectedPhase = phase;
    this.selectedPhaseArray = [];
    for (let i = 0; i < phase - 1; i++) {
      this.selectedPhaseArray.push(i);
    }
  }

  sortByName(objects: any[]): any[] {
    return objects.sort((a, b) => {
      const nameA = a.temporary_id?.toLowerCase();
      const nameB = b.temporary_id?.toLowerCase();

      if (nameA < nameB) return -1; // a comes before b
      if (nameA > nameB) return 1; // a comes after b
      return 0; // names are equal
    });
  }

  convertDeltaToHtml(delta: any): string {
    const converter = new QuillDeltaToHtmlConverter(delta.ops, {
      inlineStyles: true, // Optional: Use inline styles if needed
    });
    return converter.convert();
  }

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
