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
import { documentRoutePaths } from '../../../documents/shared/DocumentRoutePaths';
import { documentsApiPaths } from '../../../documents/shared/DocumentsApiPaths';
import { clientAdminRoutePaths } from '../../../client-admin/shared/ClientAdminRoutePaths';

interface Metric {
  id: string;
  name: string;
  values: Array<{ title: string; uom: string; value: number }>;
}

@Component({
  selector: 'app-view-category-component',
  templateUrl: './view-category-component.component.html',
  styleUrl: './view-category-component.component.scss',
})
export class ViewCategoryComponentComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  protected readonly router = inject(Router);
  protected readonly gs = inject(GlobalService);
  private readonly http = inject(HttpService);
  private readonly message = inject(NzMessageService);

  globalRoutes = new RoutePaths();
  private readonly masterApiPaths = new MastersApiPaths();
  protected readonly clientRoutePaths = new ClientRoutePaths();

  categoryName: string = '';
  categoryId!: number;
  subCategoryName: string = '';
  componentId!: number;

  isClientEdit: boolean = false;
  isClientView: boolean = false;
  clientId!: number;
  clientDetails: any;

  isDocumentView: boolean = false;
  isDocumentEdit: boolean = false;
  documentId!: number;
  documentDetails: any;

  isClientAdmin: boolean = false;
  isClientAdminView: boolean = false;
  isClientAdminEdit: boolean = false;
  clientAdminId!: number;

  selectedPhase!: number;
  selectedPhaseArray: any[] = [];

  ngOnInit() {
    this.route.params.subscribe((route) => {
      if (
        this.router.url.includes(clientAdminRoutePaths.editDocument) ||
        this.router.url.includes(clientAdminRoutePaths.viewComponent)
      ) {
        console.log(route);
        const clientAdminId =
          +this.gs.userDetails?.id ??
          +JSON.parse(<string>localStorage.getItem('userDetails'))?.id;
        const documentId = +route['document-id'];
        const componentId = +route['component-id'];

        if (isNaN(documentId) || isNaN(componentId)) {
          this.router.navigate(['/404']);
          return;
        }

        if (this.router.url.includes(clientAdminRoutePaths.editDocument)) {
          this.isClientAdminView = false;
          this.isClientAdminEdit = true;
        } else {
          this.isClientAdminView = true;
          this.isClientAdminEdit = false;
        }

        this.isDocumentView = true;
        this.isClientAdmin = true;
        this.clientAdminId = clientAdminId;
        this.documentId = documentId;
        this.componentId = componentId;

        this.gs.breadcrumbs = [
          {
            title: 'User',
            routerLink: `/${this.globalRoutes.documents}/`,
          },
          {
            title: 'Document',
            routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}`,
          },
          {
            title: '-',
            routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${clientAdminRoutePaths.editDocument}/${this.documentId}`,
          },
          {
            title: 'Value Driver',
            routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${ this.isClientAdminView ? clientAdminRoutePaths.viewDocument : clientAdminRoutePaths.editDocument}/${documentId}`,
            queryParams: { tab: 3 }
          },
          {
            title: '-',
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
            routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${clientAdminRoutePaths.editDocument}/${this.documentId}/${clientAdminRoutePaths.editComponent}/${this.componentId}`,
          },
        ];

        this.getDocumentDetails();
        this.getDocumentComponentDetails();

        return;
      }

      if (this.router.url.includes(documentRoutePaths.viewComponent)) {
        if (isNaN(+route['id']) || isNaN(+route['component-id'])) {
          this.router.navigate(['/', this.globalRoutes.documents]);
          return;
        }

        if (this.router.url.includes(documentRoutePaths.editDocument)) {
          this.isDocumentEdit = true;
        }

        this.isDocumentView = true;
        this.documentId = +route['id'];
        this.componentId = +route['component-id'];

        this.gs.breadcrumbs = [
          {
            title: 'Documents',
            routerLink: `/${this.globalRoutes.documents}/`,
          },
          {
            title: '-',
            routerLink: `/${this.globalRoutes.documents}/${documentRoutePaths.editDocument}/${this.documentId}`,
          },
          {
            title: '-',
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
            routerLink: `/${this.globalRoutes.documents}/${documentRoutePaths.editDocument}/${this.documentId}/${documentRoutePaths.editComponent}/${this.componentId}`,
          },
        ];

        this.getDocumentDetails();
        this.getDocumentComponentDetails();
        return;
      }

      if (this.router.url.includes(this.clientRoutePaths.viewComponent)) {
        if (isNaN(+route['id']) || isNaN(+route['component-id'])) {
          this.router.navigate(['/', this.globalRoutes.clients]);
          return;
        }

        this.isClientEdit = true;
        this.clientId = +route['id'];
        this.componentId = +route['component-id'];

        this.gs.breadcrumbs = [
          {
            title: 'Clients',
            routerLink: `/${this.globalRoutes.clients}/`,
          },
          {
            title: this.categoryName,
            routerLink: `/${this.globalRoutes.clients}/${this.clientRoutePaths.viewClient}/${this.clientId}`,
          },
          {
            title: this.subCategoryName,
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
            routerLink: !this.isClientEdit
              ? `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/edit/${this.componentId}`
              : `/${this.globalRoutes.clients}/${this.clientRoutePaths.editClient}/${this.clientId}/${this.clientRoutePaths.editComponent}/${this.componentId}`,
          },
        ];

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
      this.componentId = +route['sub-category-id'];
      this.getCategoryComponentDetails();
      this.getValueDriverCategoryDetails();

      this.categoryName = '-';
      this.subCategoryName = '-';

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
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/view/${this.componentId}`,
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
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/edit/${this.componentId}`,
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
        `${this.masterApiPaths.valueDriverCategoryComponent}/${this.componentId}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.valueDriverComponentDetails = res?.data;
          this.gs.breadcrumbs[2].title = res?.data?.name;

          this.valueDriverComponentDetails.challenge_details =
            this.gs.convertDeltaToHtml(res?.data?.challenges);

          this.valueDriverComponentDetails.solution_details =
            this.gs.convertDeltaToHtml(res?.data?.solution_benefit);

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
        `${clientCategoryComponent}/${this.clientId}/${this.componentId}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.valueDriverComponentDetails = res?.data;
          this.gs.breadcrumbs[2].title = res?.data?.name;

          this.valueDriverComponentDetails.challenge_details =
            this.gs.convertDeltaToHtml(res?.data?.challenges);

          this.valueDriverComponentDetails.solution_details =
            this.gs.convertDeltaToHtml(res?.data?.solution_benefit);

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
            ) ?? [];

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

  getDocumentDetails() {
    // this.isLoading = true;
    this.http
      .getApi(`${documentsApiPaths.documentDetails}/${this.documentId}/`)
      .subscribe({
        next: (res: any) => {
          this.documentDetails = res?.data;

          this.gs.breadcrumbs[this.isClientAdmin ? 2 : 1].title =
            res?.data?.document_name;

          this.onChangePhase(res?.data?.planning_range);
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong.');
          // this.isLoading = false;
        },
      });
  }

  getDocumentComponentDetails() {
    this.http
      .getApi(
        `${documentsApiPaths.documentValueDriversComponent}/${this.documentId}/${this.componentId}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.valueDriverComponentDetails = res?.data;

          this.gs.breadcrumbs[this.isClientAdmin ? 4 : 2].title =
            res?.data?.name;

          this.valueDriverComponentDetails.challenge_details =
            this.gs.convertDeltaToHtml(res?.data?.challenges);

          this.valueDriverComponentDetails.solution_details =
            this.gs.convertDeltaToHtml(res?.data?.solution_benefit);

          this.industries = res?.data?.industry?.map(
            (industry: any) => industry?.name,
          );

          this.geographies = res?.data?.geography?.map(
            (geography: any) => geography?.name,
          );

          this.baselineAssumptions = this.sortByName(
            res?.data?.subcomponents?.filter(
              (assumption: any) => assumption?.section_heading == 'baseline',
            ),
          );

          this.improvementAssumptions = res?.data?.subcomponents?.filter(
            (assumption: any) => assumption?.section_heading === 'improvement',
          );

          this.benefitAssumptions = res?.data?.subcomponents?.filter(
            (assumption: any) => assumption?.section_heading === 'benefit',
          );

          this.phasingAssumptions =
            res?.data?.subcomponents?.filter(
              (assumption: any) => assumption?.section_heading === 'phasing',
            ) ?? [];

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

  onChangePhase(phase: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7) {
    this.selectedPhase = phase;
    this.selectedPhaseArray = [];
    for (let i = 0; i < phase - 1; i++) {
      this.selectedPhaseArray.push(i);
    }
  }

  sortByName(objects: any[]): any[] {
    return objects?.sort((a, b) => {
      const nameA = a.temporary_id?.toLowerCase();
      const nameB = b.temporary_id?.toLowerCase();

      if (nameA < nameB) return -1; // a comes before b
      if (nameA > nameB) return 1; // a comes after b
      return 0; // names are equal
    });
  }

  onGoBack() {
    if (this.isClientAdmin) {
      this.router.navigate(
        [
          '/' +
            this.globalRoutes.client_admin +
            '/' +
            this.globalRoutes.documents +
            '/' +
            (this.isClientAdminEdit
              ? clientAdminRoutePaths.editDocument
              : clientAdminRoutePaths.viewDocument) +
            '/' +
            this.documentId,
        ],
        { queryParams: { tab: 3 } },
      );
    } else if (this.isDocumentView) {
      this.router.navigate(
        [
          '/',
          this.globalRoutes.documents,
          this.isDocumentEdit
            ? documentRoutePaths.editDocument
            : documentRoutePaths.viewDocument,
          this.documentId,
        ],
        { queryParams: { tab: 3 } },
      );
    } else if (this.isClientEdit) {
      this.router.navigate(
        [
          '/',
          this.globalRoutes.clients,
          this.router.url?.includes(this.clientRoutePaths.viewClient)
            ? this.clientRoutePaths.viewClient
            : this.clientRoutePaths.editClient,
          this.clientId,
        ],
        { queryParams: { tab: 3 } },
      );
    } else {
      this.router.navigate([
        '/',
        this.globalRoutes.masters,
        this.globalRoutes.value_driver_category,
        'view',
        this.categoryId,
      ]);
    }
  }

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
