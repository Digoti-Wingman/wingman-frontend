import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { QuillDeltaToHtmlConverter } from 'quill-delta-to-html';

import { RoutePaths } from '../../../shared/RoutePaths';
import { GlobalService } from '../../../shared/services/global.service';
import { MastersApiPaths } from '../../shared/MastersAPIPaths';
import { HttpService } from '../../../shared/services/http.service';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import {
  ClientRoutePaths,
  clientRoutePaths,
} from '../../../clients/shared/ClientRoutePaths';
import {
  clientCategoryComponent,
  clients,
} from '../../../clients/shared/ClientApiPaths';
import { documentRoutePaths } from '../../../documents/shared/DocumentRoutePaths';
import { documentsApiPaths } from '../../../documents/shared/DocumentsApiPaths';
import { clientAdminRoutePaths } from '../../../client-admin/shared/ClientAdminRoutePaths';
import {Title} from '@angular/platform-browser';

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
  private readonly title = inject(Title);

  globalRoutes = new RoutePaths();
  private readonly masterApiPaths = new MastersApiPaths();
  // protected readonly clientRoutePaths = new ClientRoutePaths();

  categoryName: string = '';
  categoryId!: number;
  subCategoryName: string = '';
  componentId!: number;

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
        this.router.url.includes(clientAdminRoutePaths.viewDocument)
      ) {
        // console.log(route);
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
            title: '-',
            routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${this.isClientAdminView ? clientAdminRoutePaths.viewDocument : clientAdminRoutePaths.editDocument}/${documentId}`,
            queryParams: { tab: 3 },
          },
          {
            title: '-',
          },
          {
            title: 'View',
          },
        ];
        this.gs.gOptions = [];

        if (this.isClientAdminEdit) {
          this.gs.gOptions.push({
            type: 'button',
            title: 'Edit Component',
            isEditIcon: true,
            routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${clientAdminRoutePaths.editDocument}/${this.documentId}/${clientAdminRoutePaths.editComponent}/${this.componentId}`,
          });
        }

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
            routerLink: `/${this.globalRoutes.documents}/${this.isDocumentEdit ? documentRoutePaths.editDocument : clientAdminRoutePaths.viewDocument}/${this.documentId}`,
            queryParams: { tab: 3 },
          },
          {
            title: '-',
          },
          {
            title: 'View',
          },
        ];
        this.gs.gOptions = [];

        this.getDocumentDetails();
        this.getDocumentComponentDetails();
        return;
      }

      if (this.router.url.includes(clientRoutePaths.viewComponent)) {
        if (isNaN(+route['id']) || isNaN(+route['component-id'])) {
          this.router.navigate(['/', this.globalRoutes.clients]);
          return;
        }

        this.isClientView = true;
        this.clientId = +route['id'];
        this.componentId = +route['component-id'];

        this.gs.breadcrumbs = [
          {
            title: 'Clients',
            routerLink: `/${this.globalRoutes.clients}/`,
          },
          {
            title: this.categoryName,
            routerLink: `/${this.globalRoutes.clients}/${clientRoutePaths.viewClient}/${this.clientId}`,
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
            routerLink: !this.isClientView
              ? `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/edit/${this.componentId}`
              : `/${this.globalRoutes.clients}/${clientRoutePaths.editClient}/${this.clientId}/${clientRoutePaths.editComponent}/${this.componentId}`,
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
    this.title.setTitle('View Value Driver: Wingman');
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
    this.isLoading = true;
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
          this.isLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.isLoading = false;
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
    this.isLoading = true;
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
          this.isLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.isLoading = false;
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

  documentComponentDetails: any;
  isLoading = false;
  getDocumentComponentDetails() {
    this.isLoading = true;
    this.http
      .getApi(
        `${documentsApiPaths.documentValueDriversComponent}/${this.documentId}/${this.componentId}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.valueDriverComponentDetails = res?.data;
          this.documentComponentDetails = res?.data;

          if (
            !this.isClientAdmin &&
            this.isDocumentEdit &&
            res?.data?.editable
          ) {
            this.gs.gOptions = [];
            this.gs.gOptions.push({
              type: 'button',
              title: 'Edit Component',
              isEditIcon: true,
              routerLink: `/${this.globalRoutes.documents}/${documentRoutePaths.editDocument}/${this.documentId}/${documentRoutePaths.editComponent}/${this.componentId}`,
            });
          }

          this.gs.breadcrumbs[this.isClientAdmin ? 4 : 3].title =
            res?.data?.name;
          this.gs.breadcrumbs[this.isClientAdmin ? 3 : 2].title =
            res?.data?.document_value_driver_category_name;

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
          this.isLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.isLoading = false;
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
    } else if (this.isClientView) {
      this.router.navigate(
        [
          '/',
          this.globalRoutes.clients,
          this.router.url?.includes(clientRoutePaths.viewClient)
            ? clientRoutePaths.viewClient
            : clientRoutePaths.editClient,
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

  onGoPrevious() {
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
            this.documentId +
            '/' +
            clientAdminRoutePaths.viewDocument +
            '/' +
            this.documentComponentDetails?.previous_document_component,
        ],
        { queryParams: { tab: 3 } },
      );
    } else {
      this.router.navigate([
        '/',
        this.globalRoutes.documents,
        this.isDocumentEdit
          ? documentRoutePaths.editDocument
          : documentRoutePaths.viewDocument,
        this.documentId,
        documentRoutePaths.viewComponent,
        this.documentComponentDetails?.previous_document_component,
      ]);
    }
  }

  onGoNext() {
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
            this.documentId +
            '/' +
            clientAdminRoutePaths.viewDocument +
            '/' +
            this.documentComponentDetails?.next_document_component,
        ],
        { queryParams: { tab: 3 } },
      );
    } else {
      this.router.navigate([
        '/',
        this.globalRoutes.documents,
        this.isDocumentEdit
          ? documentRoutePaths.editDocument
          : documentRoutePaths.viewDocument,
        this.documentId,
        documentRoutePaths.viewComponent,
        this.documentComponentDetails?.next_document_component,
      ]);
    }
  }

  isEditValueModal = false;
  editedValue: number | undefined = undefined;
  editItem: any;
  currentEditItem: 'baseline' | 'improvement' | 'phaseConfig' | undefined;
  editPhaseIndex: number | undefined;
  onOpenEditValueModal(
    item: any,
    currentEditItem: 'baseline' | 'improvement' | 'phaseConfig',
    index?: number,
  ) {
    this.currentEditItem = currentEditItem;
    this.editItem = item;
    if(currentEditItem === 'improvement') {
      this.editedValue = parseFloat(item?.value?.replace(/%/g, '')?.trim());
    } else if(currentEditItem === "phaseConfig") {
      this.editedValue = parseFloat(item?.replace(/%/g, '')?.trim()) ?? undefined;
      this.editPhaseIndex = index ?? undefined;
    } else {
      this.editedValue = item?.value ?? undefined;
    }
    this.isEditValueModal = true;
  }

  onSaveValue() {
    if(!this.editedValue || this.editedValue < 0) {
      this.message.error('Please enter a valid value.');
      return;
    }

    const data: any = {
      name: this.documentComponentDetails?.name,
      challenges_label: this.documentComponentDetails?.challenges_label,
      challenges: this.documentComponentDetails?.challenges,
      solution_benefit_label:
        this.documentComponentDetails?.solution_benefit_label,
      solution_benefit: this.documentComponentDetails?.solution_benefit,
      subcomponents: [],
      document_value_driver_category:
        this.documentComponentDetails?.document_value_driver_category,
      dvdcc_id: this.documentComponentDetails?.dvdcc_id,
      id: this.documentComponentDetails?.id,
    };

    const baselines = this.documentComponentDetails?.subcomponents?.filter(
      (subcomponent: any) =>
        subcomponent?.temporary_id?.startsWith('BL') &&
        subcomponent?.temporary_id !== 'BLT',
    );
    const baselineSubComponents = baselines.map(
      (baseline: any, index: number) => {
        const baselineEntry: any = {
          section_heading: 'baseline',
          temporary_id: baseline?.temporary_id,
          document_input_assumption: baseline?.document_input_assumption?.id,
          formulae: null,
          remarks: baseline?.remarks?.length > 0 ? baseline?.remarks : null,
          value:
            this.currentEditItem === 'baseline' && baseline?.id === this.editItem?.id
              ? this.editedValue
              : baseline?.value,
          uom: baseline?.uom?.id,
          phasing: false,
          is_deleted: false,
          id: baseline?.id,
          document_value_driver_category_component:
            baseline?.document_value_driver_category_component,
        };
        return baselineEntry;
      },
    );
    data?.subcomponents?.push(...baselineSubComponents);

    const totalBaselineData =
      this.documentComponentDetails?.subcomponents?.find(
        (subcomponent: any) => subcomponent?.temporary_id === 'BLT',
      );
    const totalBaseline: any = {
      section_heading: 'baseline',
      temporary_id: 'BLT',
      name: 'Baseline Value',
      uom: totalBaselineData?.uom?.id, // 3 is the id for currency (given from backend)
      formulae: totalBaselineData?.formulae,
      remarks: totalBaselineData?.remarks,
      document_input_assumption: null,
      phasing: false,
      is_deleted: false,
      id: totalBaselineData?.id,
      document_value_driver_category_component:
        totalBaselineData?.document_value_driver_category_component,
    };
    data?.subcomponents?.push(totalBaseline);

    const improvementData = this.documentComponentDetails?.subcomponents?.find(
      (subcomponent: any) => subcomponent?.temporary_id === 'IM',
    );
    const improvement: any = {
      section_heading: 'improvement',
      temporary_id: 'IM',
      name: improvementData?.name,
      uom: improvementData?.uom?.id,
      value:
        this.currentEditItem === 'improvement' && improvementData?.id === this.editItem?.id
        ? `${this.editedValue}`
        : `${improvementData?.value}`,
      remarks: improvementData?.remarks,
      document_input_assumption: null,
      phasing: false,
      is_deleted: false,
      id: improvementData?.id,
      document_value_driver_category_component:
        improvementData?.document_value_driver_category_component,
    };
    data?.subcomponents?.push(improvement);

    const benefitData = this.documentComponentDetails?.subcomponents?.find(
      (subcomponent: any) => subcomponent?.temporary_id === 'AB',
    );
    const benefit: any = {
      section_heading: 'benefit',
      temporary_id: 'AB',
      name: 'Annual Steady State Benefit',
      uom: benefitData?.uom?.id,
      value: benefitData?.value,
      formulae: benefitData?.formulae,
      remarks: benefitData?.remarks,
      document_input_assumption: null,
      // "dvdccs_id": "DVDCCS083",
      phasing: false,
      is_deleted: false,
      id: benefitData?.id,
      document_value_driver_category_component:
        benefitData?.document_value_driver_category_component,
    };
    data?.subcomponents?.push(benefit);

    const phasingConfigData =
      this.documentComponentDetails?.subcomponents?.find(
        (subcomponent: any) => subcomponent?.temporary_id === 'PC',
      );
    if(this.currentEditItem === 'phaseConfig' && this.editPhaseIndex !== undefined) {
      phasingConfigData.phasing_details[0].phasing_config[this.editPhaseIndex] = `${this.editedValue}%`;
      console.log(phasingConfigData.phasing_details[0].phasing_config[this.editPhaseIndex]);
      console.log(this.editPhaseIndex);
    }
    const phasingConfig: any = {
      section_heading: 'phasing',
      temporary_id: 'PC',
      name: 'Phasing Configuration',
      phasing: this.selectedPhase > 0,
      phasing_details: [
        {
          financial_horizon_value:
            phasingConfigData?.phasing_details?.[0]?.financial_horizon_value,
          financial_horizon_unit: 'Years',
          phasing_config: phasingConfigData?.phasing_details?.[0]?.phasing_config,
          id: phasingConfigData?.phasing_details?.[0]?.id,
          dvdcm_phasing: phasingConfigData?.id,
        },
      ],
      is_deleted: false,
      id: phasingConfigData?.id,
      document_value_driver_category_component:
        phasingConfigData?.document_value_driver_category_component,
    };
    data?.subcomponents?.push(phasingConfig);

    const annualBenefitData =
      this.documentComponentDetails?.subcomponents?.find(
        (subcomponent: any) => subcomponent?.temporary_id === 'PAB',
      );
    const annualBenefit: any = {
      section_heading: 'phasing',
      temporary_id: 'PAB',
      name: 'Monetary Benefit',
      uom: annualBenefitData?.uom?.id, // 3 is the id for currency (given from backend)
      phasing: this.selectedPhase > 0,
      phasing_details: [
        {
          financial_horizon_value:
            annualBenefitData?.phasing_details?.[0]?.financial_horizon_value,
          financial_horizon_unit: 'Years',
          formulae: annualBenefitData?.phasing_details?.[0]?.formulae,
          id: annualBenefitData?.phasing_details?.[0]?.id,
          dvdcm_phasing: annualBenefitData?.id,
        },
      ],
      id: annualBenefitData?.id,
    };
    data?.subcomponents?.push(annualBenefit);

    const phases = this.documentComponentDetails?.subcomponents?.filter(
      (phase: any) => phase?.temporary_id?.startsWith('PH'),
    );
    const phasingSubComponents = phases?.map((phase: any, index: number) => {
      const phaseEntry: any = {
        id: phase?.id,
        section_heading: 'phasing',
        temporary_id: 'PH' + (index + 1),
        name: phase?.name,
        uom: phase?.uom?.id,
        phasing: phase?.phasing,
        phasing_details: [
          {
            financial_horizon_value:
              phase?.phasing_details?.[0]?.financial_horizon_value,
            financial_horizon_unit: 'Years',
            formulae: phase?.phasing_details?.[0]?.formulae,
            id: phase?.phasing_details?.[0]?.id,
            dvdcm_phasing: phase?.id,
          },
        ],
      };
      return phaseEntry;
    });
    data?.subcomponents?.push(...phasingSubComponents);

    this.http
      .putApi(
        `${documentsApiPaths.documentValueDriversComponent}/${this.documentId}/${this.componentId}/update/`,
        data,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success(`Baseline value updated.`);
          this.getDocumentComponentDetails();
          this.onModalClose();
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(err?.error?.message ?? 'Something went wrong.');
        },
      });
  }

  onModalClose() {
    this.isEditValueModal = false;
    this.editedValue = undefined;
    this.editItem = undefined;
  }

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
