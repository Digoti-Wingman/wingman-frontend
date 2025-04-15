import { Component, Inject, inject, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { QUILL_CONFIG_TOKEN, QuillConfig, QuillModule } from 'ngx-quill';
import { GlobalService } from '../../../shared/services/global.service';
import { RoutePaths } from '../../../shared/RoutePaths';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpService } from '../../../shared/services/http.service';
import { MastersApiPaths } from '../../shared/MastersAPIPaths';
import { BehaviorSubject, debounceTime, switchMap } from 'rxjs';
import { ClientRoutePaths } from '../../../clients/shared/ClientRoutePaths';
import {
  clientCategoryComponent,
  clients,
} from '../../../clients/shared/ClientApiPaths';
import { documentRoutePaths } from '../../../documents/shared/DocumentRoutePaths';
import { documentsApiPaths } from '../../../documents/shared/DocumentsApiPaths';
import { clientAdminRoutePaths } from '../../../client-admin/shared/ClientAdminRoutePaths';
import { positiveNumberPattern } from '../../../shared/global.variables';
import {Title} from '@angular/platform-browser';

@Component({
  selector: 'app-add-edit-category-component',
  templateUrl: './add-edit-category-component.component.html',
  styleUrl: './add-edit-category-component.component.scss',
})
export class AddEditCategoryComponentComponent implements OnInit {
  private readonly http = inject(HttpService);
  private readonly fb = inject(FormBuilder);
  protected readonly gs = inject(GlobalService);
  private readonly message = inject(NzMessageService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  protected readonly globalRoutes = new RoutePaths();
  protected readonly clientRoutePaths = new ClientRoutePaths();
  private readonly masterApiPaths = new MastersApiPaths();

  categoryName: string = '';
  categoryId!: number | string;

  isEdit: boolean = false;
  componentId!: number;
  subCategoryName: string = '';

  isClientEdit: boolean = false;
  clientId!: number;
  clientDetails: any;

  isDocumentAdd: boolean = false;
  isDocumentEdit: boolean = false;
  documentId!: number;
  documentDetails: any;

  isClientAdmin: boolean = false;
  clientAdminId!: number;

  addEditComponentForm!: FormGroup;

  selectedPhase: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 = 3;
  selectedPhaseArray: any[] = [null, null, null];
  phaseOptions = [1, 2, 3, 4, 5, 6, 7];
  phasingConfigValues: any[] = [];

  inputAssumptions: any[] = [];
  autoCompleteOptions: string[] = [];
  filteredAutoCompleteOptions: string[] = [];

  isAddEditAssumptionModalVisible: boolean = false;
  assumptionForm: FormGroup = this.fb.group({
    name: [undefined, [Validators.required]],
    value: [
      undefined,
      [Validators.required, Validators.pattern(positiveNumberPattern)],
    ],
    uom: [undefined, [Validators.required]],
    industry: [[], [Validators.required]],
    geography: [[], [Validators.required]],
    product: [[], [Validators.required]],
  });

  isRemarkModalVisible: boolean = false;
  remark: string = '';
  // To store the form control current editable remark
  selectedRemarkControl: any;

  constructor(@Inject(QUILL_CONFIG_TOKEN) config: QuillConfig) {}

  ngOnInit() {
    this.addEditComponentForm = this.createForm();
    this.onChangePhase(7);
    this.getLists();

    this.autoCompleteOptions = ['BLT', 'IM', 'AB'];

    // Checking for valid route params
    this.route.params.subscribe((route) => {
      if (
        this.router.url.includes(documentRoutePaths.addComponent) ||
        this.router.url.includes(clientAdminRoutePaths.addComponent)
      ) {
        if (this.router.url.includes(clientAdminRoutePaths.addComponent)) {
          const clientAdminId =
            +this.gs.userDetails?.id ??
            +JSON.parse(<string>localStorage.getItem('userDetails'))?.id;
          const documentId = +route['document-id'];
          const categoryId = route['category-id'];

          if (isNaN(documentId)) {
            this.message.error('Invalid Operation');
            this.router.navigate(['/404']);
            return;
          }

          this.isClientAdmin = true;
          this.clientAdminId = clientAdminId;
          this.documentId = documentId;
          this.categoryId = categoryId;

          this.gs.breadcrumbs = [
            {
              title: 'User',
              routerLink: `/${this.globalRoutes.client_admin}/${this.clientAdminId}`,
            },
            {
              title: 'Edit Document',
              routerLink: `/${this.globalRoutes.client_admin}/${this.clientAdminId}/${clientAdminRoutePaths.editDocument}/${this.documentId}`,
            },
            {
              title: '-',
            },
            {
              title: 'Create Value Driver',
            },
          ];
        } else {
          const documentId = +route['id'];
          const categoryId = route['category-id'];

          if (isNaN(documentId)) {
            this.message.error('Invalid Operation');
            this.router.navigate(['/404']);
            return;
          }

          this.isClientAdmin = false;
          this.documentId = documentId;
          this.categoryId = categoryId;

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
              title: 'Create Value Driver',
            },
          ];
        }

        this.title.setTitle('Create Value Driver: Wingman');

        this.isDocumentAdd = true;
        this.isDocumentEdit = false;

        this.gs.gOptions = [];

        this.onAddBaselineField();

        this.getDocumentDetails();
        return;
      }

      if (
        this.router.url.includes(documentRoutePaths.editComponent) ||
        this.router.url.includes(clientAdminRoutePaths.editComponent)
      ) {
        if (this.router.url.includes(clientAdminRoutePaths.editComponent)) {
          const clientAdminId =
            +this.gs.userDetails?.id ??
            +JSON.parse(<string>localStorage.getItem('userDetails'))?.id;
          const documentId = +route['document-id'];
          const componentId = +route['component-id'];

          if (isNaN(documentId) || isNaN(componentId)) {
            this.message.error('Invalid Operation');
            this.router.navigate(['/404']);
            return;
          }

          this.isClientAdmin = true;
          this.clientAdminId = clientAdminId;
          this.documentId = documentId;
          this.componentId = componentId;

          this.gs.breadcrumbs = [
            {
              title: 'User',
              routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.users}`,
            },
            {
              title: 'Document',
              routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}`,
            },
            {
              title: '-',
              routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${clientAdminRoutePaths.editDocument}/${documentId}`,
            },
            {
              title: 'Value Driver',
              routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${clientAdminRoutePaths.editDocument}/${documentId}`,
              queryParams: { tab: 3 },
            },
            {
              title: '-',
              routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}/${clientAdminRoutePaths.editDocument}/${documentId}/${clientAdminRoutePaths.viewComponent}/${componentId}`,
            },
            {
              title: 'Edit',
            },
          ];
        } else {
          const documentId = +route['id'];
          const componentId = +route['component-id'];

          if (isNaN(documentId) || isNaN(componentId)) {
            this.message.error('Invalid Operation');
            this.router.navigate(['/404']);
            return;
          }

          this.isClientAdmin = false;
          this.documentId = documentId;
          this.componentId = componentId;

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
              title: 'Edit',
            },
          ];
        }

        this.title.setTitle('Edit Value Driver: Wingman');

        this.isDocumentAdd = false;
        this.isDocumentEdit = true;

        this.gs.gOptions = [];

        this.getDocumentDetails();
        this.getDocumentComponentDetails();
        return;
      }

      if (this.router.url.includes(this.clientRoutePaths.editComponent)) {
        if (isNaN(+route['id']) || isNaN(+route['component-id'])) {
          this.message.error('Invalid Operation');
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
            title: '-',
            routerLink: `/${this.globalRoutes.clients}/${this.clientRoutePaths.editClient}/${this.clientId}`,
          },
          {
            title: '-',
            routerLink: `/${this.globalRoutes.clients}/${this.clientRoutePaths.viewClient}/${this.clientId}/${this.clientRoutePaths.viewComponent}/${this.componentId}`,
          },
          {
            title: 'Edit',
          },
        ];
        this.gs.gOptions = [];

        this.title.setTitle('Edit Value Driver: Wingman');

        this.getClientDetails();
        this.getClientComponentDetails();
        this.searchChange$
          .pipe(
            debounceTime(500),
            switchMap((name) => this.onSearchInputAssumption(name)),
          )
          .subscribe({
            next: (res: any) => {
              this.inputAssumptions = res?.data;
            },
            error: (error: any) => {
              console.log(error);
              // this.message.error(error?.error?.message ?? 'Something went wrong');
            },
          });
        return;
      }

      this.categoryId = +route['category-id'];

      this.isEdit = !!route['sub-category-id'];
      this.componentId = +route['sub-category-id'];

      // Checking if in a wrong path
      if (
        isNaN(+route['category-id']) ||
        (route['sub-category-id'] && isNaN(+route['sub-category-id']))
      ) {
        this.router.navigate([
          '/',
          this.globalRoutes.masters,
          valueDriverCategoryRoute,
        ]);
        return;
      }

      // Updating breadcrumbs
      this.gs.breadcrumbs = [
        {
          title: 'Value Driver Category',
          routerLink: '/masters/value-driver-category',
        },
        {
          title: this.categoryName,
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/view/${this.categoryId}`,
        },
      ];

      if (this.isEdit) {
        this.gs.breadcrumbs.push(
          {
            title: this.subCategoryName,
            routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/view/${this.componentId}`,
          },
          {
            title: 'Edit',
          },
        );

        this.title.setTitle('Edit Value Driver: Wingman');

        // Fetching Category Component details to patch the form
        this.getCategoryComponentDetails();
      } else {
        this.gs.breadcrumbs.push({
          title: 'Add Value Driver Component',
        });

        this.title.setTitle('Create Value Driver: Wingman');

        // this is to save have config values if we're not in edit mode or
        this.phasingConfigValues = [null, null, null, null, null, null, null];

        this.onAddBaselineField();
      }

      this.gs.gOptions = [];

      this.getValueDriverCategoryDetails();
      this.searchChange$
        .pipe(
          debounceTime(500),
          switchMap((name) => this.onSearchInputAssumption(name)),
        )
        .subscribe({
          next: (res: any) => {
            this.inputAssumptions = res?.data;
          },
          error: (error: any) => {
            console.log(error);
            // this.message.error(error?.error?.message ?? 'Something went wrong');
          },
        });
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

          if (!this.isEdit) {
            this.addEditComponentForm
              ?.get('product')
              ?.patchValue(res?.data?.category_product_id);
          }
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
          // res.data = res;
          this.valueDriverComponentDetails = res?.data;
          this.gs.breadcrumbs[2].title = res?.data?.name;

          this.patchForm(res.data);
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
          this.documentDetails = res?.data ?? res;
          this.gs.breadcrumbs[this.isClientAdmin ? 2 : 1].title =
            res?.data?.document_name;

          this.getDocumentUoMs();
          this.addEditComponentForm
            .get('phase')
            ?.patchValue(res?.data?.planning_range);
          this.onChangePhase(res?.data?.planning_range);

          if (this.isDocumentAdd) {
            this.addEditComponentForm.patchValue({
              industry: res?.data?.industry[0]?.industry_id ?? undefined,
              geography: res?.data?.geography[0]?.geography_id ?? undefined,
            });
          }

          this.addEditComponentForm.get('industry')?.clearValidators();
          this.addEditComponentForm.get('geography')?.clearValidators();
          this.addEditComponentForm.get('product')?.clearValidators();
          this.addEditComponentForm.get('product')?.updateValueAndValidity();

          this.searchChange$
            .pipe(
              debounceTime(500),
              switchMap((name) => this.onSearchInputAssumption(name)),
            )
            .subscribe({
              next: (res: any) => {
                this.inputAssumptions = res?.data?.assumptions?.assumptions;
              },
              error: (error: any) => {
                console.log(error);
                // this.message.error(error?.error?.message ?? 'Something went wrong');
              },
            });
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong.');
          // this.isLoading = false;
        },
      });
  }

  documentUoMs: any;
  getDocumentUoMs() {
    const data: any = {
      document_id: this.documentId,
      list: 'uoms',
    };

    this.http.getApi(`uom-assumptions/`, data).subscribe({
      next: (res: any) => {
        this.documentUoMs = res.data?.uoms;
      },
      error: (error: any) => {
        console.log(error);
        this.message.error(error?.error?.message ?? 'Something went wrong');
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

          this.patchDocumentForm(res?.data);
        },
        error: (error: any) => {
          console.log(error);
        },
      });
  }

  patchDocumentForm(data: any) {
    this.addEditComponentForm.patchValue({
      componentId: this.componentId,
      name: data?.name,
      challengeHeading: data?.challenges_label,
      challengeDetails: data?.challenges,
      solutionHeading: data?.solution_benefit_label,
      solutionDetails: data?.solution_benefit,
      product: data?.product?.product_id,
      industry: data?.industry?.map(
        (industry: any) => industry?.industry_id,
      )[0],
      geography: data?.geography?.map(
        (geography: any) => geography?.geography_id,
      )[0],
    });

    this.addEditComponentForm.get('industry')?.disable();
    this.addEditComponentForm.get('geography')?.disable();

    let baselines = data?.subcomponents?.filter(
      (item: any) =>
        item.section_heading === 'baseline' && item.temporary_id !== 'BLT',
    );

    baselines = this.sortByName(baselines);

    baselines
      .map((baseline: any) => {
        const inputAssumption = {
          id: baseline?.document_input_assumption?.id,
          name: baseline?.document_input_assumption?.name,
          value: baseline?.document_input_assumption?.value,
          uom: baseline?.document_input_assumption?.uom,
        };
        this.inputAssumptions.push(inputAssumption);

        return {
          id: baseline?.id,
          title: inputAssumption,
          uom: baseline?.uom?.id,
          value: baseline?.value,
          formulae: null,
          remark: baseline?.remarks,
          dvdccs_id: baseline?.dvdccs_id,
        };
      })
      .forEach((baseline: any) => {
        this.onAddBaselineField(baseline);
      });

    // Patch Total Baseline
    const totalBaseline = data?.subcomponents?.find(
      (item: any) =>
        item.section_heading === 'baseline' && item.temporary_id === 'BLT',
    );
    this.addEditComponentForm.patchValue({
      totalBaselineId: totalBaseline?.id,
      totalBaselineUom: totalBaseline?.uom?.id,
      totalBaselineFormula: totalBaseline?.formulae,
      totalBaselineRemark: totalBaseline?.remarks,
    });
    this.totalBaselineFormula = totalBaseline?.formulae;

    // Patch Benefit
    const benefit =
      data?.subcomponents?.filter(
        (item: any) => item.section_heading === 'benefit',
      )[0] ?? {};
    this.addEditComponentForm.patchValue({
      benefitId: benefit?.id,
      benefitUom: benefit?.uom?.id,
      benefitValue: benefit?.value,
      benefitFormulae: benefit?.formulae,
      benefitRemark: benefit?.remarks,
    });
    this.benefitFormula = benefit?.formulae;

    // Patch Improvement
    const improvement =
      data?.subcomponents?.filter(
        (item: any) => item.section_heading === 'improvement',
      )[0] ?? {};
    this.addEditComponentForm.patchValue({
      improvementId: improvement?.id,
      improvementTitle: improvement?.name,
      improvementValue: +improvement?.value?.toString()?.replace('%', ''),
      improvementRemark: improvement?.remarks,
    });

    // Patch Phasing Configuration
    const phaseConfiguration = data?.subcomponents?.find(
      (item: any) =>
        item.section_heading === 'phasing' && item.temporary_id === 'PC',
    );

    const phaseValue =
      +phaseConfiguration?.phasing_details[0]?.financial_horizon_value;
    this.addEditComponentForm.get('phase')?.patchValue(phaseValue);

    this.phasingConfigValues =
      phaseConfiguration?.phasing_details[0]?.phasing_config?.map(
        (value: string | number) =>
          value ? value?.toString().replace('%', '') : undefined,
      );

    this.addEditComponentForm.patchValue({
      phaseConfigurationId: phaseConfiguration?.id,
      phaseConfigurationSubId: phaseConfiguration?.phasing_details[0]?.id,
      phaseConfiguration: this.phasingConfigValues,
    });

    this.addEditComponentForm.patchValue({
      documentPhasingConfigId:
        phaseConfiguration?.phasing_details[0]?.dvdccp_id,
      documentPhasingConfigSubId: phaseConfiguration?.dvdccs_id,
    });

    const phases = data?.subcomponents?.filter(
      (item: any) =>
        item.section_heading === 'phasing' &&
        item.temporary_id !== 'PC' &&
        item.temporary_id !== 'PAB',
    );
    phases.forEach((phase: any) => {
      const values = phase?.phasing_details[0]?.formulae;

      const phaseData: any = {
        title: phase?.name,
        id: phase?.id,
        uom: phase?.uom?.id,
        values: values,
      };

      phaseData.documentSubId = phase?.dvdccs_id;
      phaseData.documentPhaseId = phase?.phasing_details[0]?.dvdccp_id;

      phaseData.subId = phase?.phasing_details[0]?.id;
      this.addPhase(phaseData);
    });

    // Patch Phasing Annual Benefit
    const annualBenefit = data?.subcomponents?.find(
      (item: any) =>
        item.section_heading === 'phasing' && item.temporary_id === 'PAB',
    );
    this.addEditComponentForm.patchValue({
      annualBenefitId: annualBenefit?.id,
      annualBenefitSubId: annualBenefit?.phasing_details[0]?.id,
      annualBenefitUom: annualBenefit?.uom?.id,
      annualBenefits: annualBenefit?.phasing_details[0]?.formulae,
    });

    this.addEditComponentForm.patchValue({
      documentAnnualSubId: annualBenefit?.dvdccs_id,
      documentAnnualPhaseId: annualBenefit?.phasing_details[0]?.dvdccp_id,
    });

    this.calculateAllEquations();
  }

  getLists() {
    this.gs.getProductList();
    this.gs.getIndustryList();
    this.gs.getGeographyList();
    if (!this.router.url?.includes(this.globalRoutes.documents)) {
      this.gs.getUnits();
    }
  }

  valueDriverComponentDetails: any;
  getCategoryComponentDetails() {
    this.http
      .getApi(
        `${this.masterApiPaths.valueDriverCategoryComponent}/${this.componentId}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.valueDriverComponentDetails = res?.data;
          this.patchForm(res?.data);

          this.gs.breadcrumbs[2].title = res?.data?.name;
        },
        error: (error: any) => {
          console.log(error);
        },
      });
  }

  // Form Setup
  createForm(): FormGroup {
    return this.fb.group({
      componentId: new FormControl<string | undefined>(undefined, []),
      name: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      industry: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      product: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      geography: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      challengeHeading: new FormControl<string | undefined>(undefined, []),
      challengeDetails: new FormControl<string | undefined>(undefined, []),
      solutionHeading: new FormControl<string | undefined>(undefined, []),
      solutionDetails: new FormControl<string | undefined>(undefined, []),
      baseline: this.fb.array([]),
      totalBaselineId: new FormControl(undefined, []),
      totalBaselineUom: new FormControl<string | undefined>(undefined, []),
      totalBaselineFormula: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      totalBaselineRemark: new FormControl<string | undefined>(undefined, []),
      improvementId: new FormControl<string | undefined>(undefined, []),
      improvementTitle: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      improvementValue: new FormControl<string | undefined>(undefined, [
        Validators.required,
        Validators.pattern(positiveNumberPattern),
      ]),
      improvementRemark: new FormControl<string | undefined>(undefined, []),
      benefitId: new FormControl<string | undefined>(undefined, []),
      benefitUom: new FormControl<string | undefined>(undefined, []),
      benefitValue: new FormControl<string | undefined>(undefined, [
        Validators.pattern(positiveNumberPattern),
      ]),
      benefitFormulae: new FormControl<string | undefined>(undefined, []),
      benefitRemark: new FormControl<string | undefined>(undefined, []),
      phase: new FormControl<0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | undefined>(7, []),
      phaseConfigurationId: new FormControl(undefined, []),
      phaseConfigurationSubId: new FormControl(undefined, []),
      clientPhasingConfigId: new FormControl(undefined, []),
      clientPhasingConfigMasterId: new FormControl(undefined, []),
      clientPhasingConfigSubId: new FormControl(undefined, []),
      documentPhasingConfigId: new FormControl(undefined, []),
      documentPhasingConfigSubId: new FormControl(undefined, []),
      phaseConfiguration: this.fb.array([]),
      phases: this.fb.array([]),
      annualBenefitId: new FormControl(undefined, []),
      annualBenefitSubId: new FormControl(undefined, []),
      clientAnnualMasterId: new FormControl(undefined, []),
      clientAnnualSubId: new FormControl(undefined, []),
      clientAnnualPhaseId: new FormControl(undefined, []),
      documentAnnualSubId: new FormControl(undefined, []),
      documentAnnualPhaseId: new FormControl(undefined, []),
      annualBenefitUom: new FormControl<string | undefined>(
        { value: undefined, disabled: true },
        [],
      ),
      annualBenefitValue: new FormControl<string | undefined>(
        { value: undefined, disabled: true },
        [],
      ),
      annualBenefits: this.fb.array([]),
    });
  }

  // Form Getters
  get baseline() {
    return this.addEditComponentForm.get('baseline') as FormArray;
  }

  get phaseConfiguration() {
    return this.addEditComponentForm.get('phaseConfiguration') as FormArray;
  }

  get phases() {
    return this.addEditComponentForm.get('phases') as FormArray;
  }

  get annualBenefits() {
    return this.addEditComponentForm.get('annualBenefits') as FormArray;
  }

  getValuesArray(phaseIndex: number): FormArray {
    const phaseGroup = this.phases.at(phaseIndex) as FormGroup;
    return phaseGroup.get('values') as FormArray;
  }

  // Patch Form
  patchForm(data: any) {
    this.addEditComponentForm.patchValue({
      componentId: this.isClientEdit ? data?.cvdcmc_id : data?.vdcmc_id,
      name: data?.name,
      challengeHeading: data?.challenges_label,
      challengeDetails: data?.challenges,
      solutionHeading: data?.solution_benefit_label,
      solutionDetails: data?.solution_benefit,
      product: this.isClientEdit
        ? data?.product?.product_id
        : data?.product[0]?.product_id,
    });

    const industryList: any[] = this.valueDriverComponentDetails?.industry?.map(
      (industry: any) => industry?.industry_id,
    );

    this.addEditComponentForm?.patchValue({
      industry: industryList,
    });
    if (this.isClientEdit) {
      this.addEditComponentForm?.get('industry')?.disable();
      this.addEditComponentForm?.get('geography')?.disable();
    }

    const geographyList: any[] =
      this.valueDriverComponentDetails?.geography?.map(
        (geography: any) => geography?.geography_id,
      );

    this.addEditComponentForm?.patchValue({
      geography: geographyList,
    });

    // Patch Baselines
    let baselines = this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.filter(
          (item: any) =>
            item.section_heading === 'baseline' && item.temporary_id !== 'BLT',
        )
      : data?.vdcmc_subcomponents?.filter(
          (item: any) =>
            item.section_heading === 'baseline' && item.temporary_id !== 'BLT',
        );

    baselines = this.sortByName(baselines);

    baselines
      .map((baseline: any) => {
        const inputAssumption = this.isClientEdit
          ? {
              id: baseline?.client_input_assumption?.input_assumption_master_id,
              name: baseline?.client_input_assumption?.name,
              value: baseline?.client_input_assumption?.value,
              uom: baseline?.client_input_assumption?.uom,
            }
          : {
              id: baseline?.input_assumption_details?.id,
              name: baseline?.input_assumption_details?.name,
              value: baseline?.input_assumption_details?.value,
              uom: baseline?.input_assumption_details?.uom,
            };
        this.inputAssumptions.push(inputAssumption);

        return {
          id: baseline?.id,
          title: inputAssumption,
          uom: baseline?.uom?.id,
          value: this.isClientEdit
            ? baseline?.client_input_assumption?.value
            : baseline?.input_assumption_details?.value,
          formulae: null,
          remark: baseline?.remarks,
        };
      })
      .forEach((baseline: any) => {
        this.onAddBaselineField(baseline);
      });

    // Patch Total Baseline
    const totalBaseline = this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.find(
          (item: any) =>
            item.section_heading === 'baseline' && item.temporary_id === 'BLT',
        )
      : data?.vdcmc_subcomponents?.find(
          (item: any) =>
            item.section_heading === 'baseline' && item.temporary_id === 'BLT',
        );
    this.addEditComponentForm.patchValue({
      totalBaselineId: totalBaseline?.id,
      totalBaselineUom: totalBaseline?.uom?.id,
      totalBaselineFormula: totalBaseline?.formulae,
      totalBaselineRemark: totalBaseline?.remarks,
    });
    this.totalBaselineFormula = totalBaseline?.formulae;

    // Patch Benefit
    const benefit = this.isClientEdit
      ? (data?.client_vdcmc_subcomponents?.filter(
          (item: any) => item.section_heading === 'benefit',
        )[0] ?? {})
      : (data?.vdcmc_subcomponents?.filter(
          (item: any) => item.section_heading === 'benefit',
        )[0] ?? {});
    this.addEditComponentForm.patchValue({
      benefitId: benefit?.id,
      benefitUom: benefit?.uom?.id,
      benefitValue: benefit?.value,
      benefitFormulae: benefit?.formulae,
      benefitRemark: benefit?.remarks,
    });
    this.benefitFormula = benefit?.formulae;

    // Patch Improvement
    const improvement = this.isClientEdit
      ? (data?.client_vdcmc_subcomponents?.filter(
          (item: any) => item.section_heading === 'improvement',
        )[0] ?? {})
      : (data?.vdcmc_subcomponents?.filter(
          (item: any) => item.section_heading === 'improvement',
        )[0] ?? {});
    this.addEditComponentForm.patchValue({
      improvementId: improvement?.id,
      improvementTitle: improvement?.name,
      improvementValue: +improvement?.value?.toString()?.replace('%', ''),
      improvementRemark: improvement?.remarks,
    });

    // Patch Phasing Configuration
    const phaseConfiguration = this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.find(
          (item: any) =>
            item.section_heading === 'phasing' && item.temporary_id === 'PC',
        )
      : data?.vdcmc_subcomponents?.find(
          (item: any) =>
            item.section_heading === 'phasing' && item.temporary_id === 'PC',
        );

    const phaseValue = this.isClientEdit
      ? +phaseConfiguration?.client_phasing_details[0]?.financial_horizon_value
      : 7;
    this.addEditComponentForm.get('phase')?.patchValue(phaseValue);

    this.phasingConfigValues = this.isClientEdit
      ? phaseConfiguration?.client_phasing_details[0]?.phasing_config?.map(
          (value: string | number) =>
            value ? value?.toString().replace('%', '') : undefined,
        )
      : phaseConfiguration?.phasing_details[0]?.phasing_config?.map(
          (value: string | number) =>
            value ? value?.toString().replace('%', '') : undefined,
        );

    this.addEditComponentForm.patchValue({
      phaseConfigurationId: phaseConfiguration?.id,
      phaseConfigurationSubId: this.isClientEdit
        ? phaseConfiguration?.client_phasing_details[0]?.id
        : phaseConfiguration?.phasing_details[0]?.id,
      phaseConfiguration: this.phasingConfigValues,
    });

    if (this.isClientEdit) {
      this.addEditComponentForm.patchValue({
        clientPhasingConfigId:
          phaseConfiguration?.client_phasing_details[0]?.cvdcmcp_id,
        clientPhasingConfigMasterId: phaseConfiguration?.cvdcmc,
        clientPhasingConfigSubId: phaseConfiguration?.cvdcmcs_id,
      });
    }

    const phases = this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.filter(
          (item: any) =>
            item.section_heading === 'phasing' &&
            item.temporary_id !== 'PC' &&
            item.temporary_id !== 'PAB',
        )
      : data?.vdcmc_subcomponents?.filter(
          (item: any) =>
            item.section_heading === 'phasing' &&
            item.temporary_id !== 'PC' &&
            item.temporary_id !== 'PAB',
        );
    phases.forEach((phase: any) => {
      const values = this.isClientEdit
        ? phase?.client_phasing_details[0]?.formulae
        : phase?.phasing_details[0]?.formulae;

      const phaseData: any = {
        title: phase?.name,
        id: phase?.id,
        uom: phase?.uom?.id,
        values: values,
      };

      if (this.isClientEdit) {
        phaseData.clientSubId = phase?.cvdcmcs_id;
        phaseData.clientPhaseId = phase?.client_phasing_details[0]?.cvdcmcp_id;
        phaseData.clientMasterId = phase?.cvdcmc;
      } else {
        phaseData.phaseSubId = phase?.vdcmcs_id;
        phaseData.phaseId = phase?.phasing_details[0]?.vdcmcp_id;
      }

      (phaseData.subId = this.isClientEdit
        ? phase?.client_phasing_details[0]?.id
        : phase?.phasing_details[0]?.id),
        this.addPhase(phaseData);
    });

    // Patch Phasing Annual Benefit
    const annualBenefit = this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.find(
          (item: any) =>
            item.section_heading === 'phasing' && item.temporary_id === 'PAB',
        )
      : data?.vdcmc_subcomponents?.find(
          (item: any) =>
            item.section_heading === 'phasing' && item.temporary_id === 'PAB',
        );
    this.addEditComponentForm.patchValue({
      annualBenefitId: annualBenefit?.id,
      annualBenefitSubId: this.isClientEdit
        ? annualBenefit?.client_phasing_details[0]?.id
        : annualBenefit?.phasing_details[0]?.id,
      annualBenefitUom: annualBenefit?.uom?.id,
      annualBenefits: this.isClientEdit
        ? annualBenefit?.client_phasing_details[0]?.formulae
        : annualBenefit?.phasing_details[0]?.formulae,
    });

    if (this.isClientEdit) {
      this.addEditComponentForm.patchValue({
        clientAnnualMasterId: annualBenefit?.cvdcmc,
        clientAnnualSubId: annualBenefit?.cvdcmcs_id,
        clientAnnualPhaseId:
          annualBenefit?.client_phasing_details[0]?.cvdcmcp_id,
      });
    }

    this.calculateAllEquations();
  }

  sortByName(objects: any[]): any[] {
    return objects.sort((a, b) => {
      const nameA = a.temporary_id.toLowerCase();
      const nameB = b.temporary_id.toLowerCase();

      if (nameA < nameB) return -1; // a comes before b
      if (nameA > nameB) return 1; // a comes after b
      return 0; // names are equal
    });
  }

  // On Add Baseline point
  onAddBaselineField(data?: any) {
    const control = this.fb.group({
      id: [data?.id ?? undefined, []],
      title: [data?.title ?? undefined, [Validators.required]],
      uom: [data?.uom ?? undefined, [Validators.required]],
      value: [
        data?.value ?? undefined,
        [Validators.required, Validators.pattern(positiveNumberPattern)],
      ],
      formulae: [data?.formulae ?? undefined, []],
      remark: [data?.remark ?? undefined, []],
      dvdccs_id: [data?.dvdccs_id ?? undefined, []],
    });

    this.baseline.push(control);
    this.autoCompleteOptions = this.autoCompleteOptions.filter(
      (option) =>
        !option.trim().startsWith('BL') || option.trim().startsWith('BLT'),
    );
    this.baseline.controls.forEach((baseline, index) =>
      this.autoCompleteOptions.push(`BL${index + 1}`),
    );
  }

  // On Remove Baseline point
  onRemoveField(type: 'baseline' | 'improvement' | 'benefit', index: number) {
    if (type === 'baseline') {
      this.baseline.removeAt(index);
      this.autoCompleteOptions = this.autoCompleteOptions.filter(
        (option) =>
          !option.trim().startsWith('BL') || option.trim().startsWith('BLT'),
      );
      this.baseline.controls.forEach((baseline, index) =>
        this.autoCompleteOptions.push(`BL${index + 1}`),
      );
    }
  }

  // Create a phase (a FormGroup with 'title' and 'values')
  createPhase(data: any): FormGroup {
    return this.fb.group({
      id: [data?.id ?? undefined, []],
      title: [data?.title ?? undefined, [Validators.required]],
      uom: [data?.uom ?? undefined, []],
      values: this.fb.array(
        data?.values?.map((value: string) =>
          this.fb.control(value, [Validators.required]),
        ),
      ),
      subId: [data?.subId ?? undefined, []],
      phaseSubId: [data?.phaseSubId ?? undefined, []],
      phaseId: [data?.phaseId ?? undefined, []],
      clientSubId: [data?.clientSubId ?? undefined, []],
      clientPhaseId: [data?.clientPhaseId ?? undefined, []],
      clientMasterId: [data?.clientMasterId ?? undefined, []],
      documentSubId: [data?.documentSubId ?? undefined, []],
      documentPhaseId: [data?.documentPhaseId ?? undefined, []],
    });
  }

  // Add a new phase
  addPhase(data?: any): void {
    if (this.phases.length >= 1) {
      this.message.error('Cannot add more phases!');
      return;
    }
    const formData: any = {
      id: data?.id ?? null,
      title: data?.title ?? null,
      uom: data?.uom ?? null,
      subId: data?.subId ?? null,
      phaseSubId: data?.phaseSubId ?? null,
      phaseId: data?.phaseId ?? null,
      clientSubId: data?.clientSubId ?? null,
      clientPhaseId: data?.clientPhaseId ?? null,
      clientMasterId: data?.clientMasterId ?? null,
      documentSubId: data?.documentSubId ?? null,
      documentPhaseId: data?.documentPhaseId ?? null,
    };

    if (data?.values?.length > 0) {
      formData.values = data?.values;
    } else {
      const val: any[] = [];

      for (let i = 0; i < this.selectedPhase; i++) {
        val.push(undefined);
      }

      formData.values = val;
    }

    // console.log(data?.values);
    // console.log(formData.values);

    this.phases.push(this.createPhase(formData));
  }

  // Remove a phase
  onRemovePhase(index: number) {
    this.phases.removeAt(index);
  }

  onChangePhase(phase: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7) {
    this.selectedPhase = phase;
    // this.addEditComponentForm.get('phase')?.patchValue(phase);
    this.selectedPhaseArray = [];

    const phaseConfigurationValues = this.phaseConfiguration.value;
    const phasesValue = this.phases.value;
    const annualBenefitValues = this.annualBenefits.value;

    this.phaseConfiguration.clear();
    this.phases.clear();
    this.annualBenefits.clear();

    // this.autoCompleteOptions = this.autoCompleteOptions.filter(
    //   (option) => !option.trim().startsWith('Y'),
    // );

    for (let i = 0; i < phase; i++) {
      if (i > 2) {
        this.selectedPhaseArray.push(i);
      }
      // this.autoCompleteOptions.push(`Y${phase + 1}`);
      this.phaseConfiguration.push(
        new FormControl(phaseConfigurationValues[i] ?? undefined, [
          Validators.required,
          Validators.pattern(positiveNumberPattern),
        ]),
      );
      this.annualBenefits.push(
        new FormControl(annualBenefitValues[i] ?? undefined, [
          Validators.required,
        ]),
      );
    }

    phasesValue.forEach((phaseEntry: any) => {
      const arr: any[] = [];
      for (let i = 0; i < phase; i++) {
        arr.push(phaseEntry.values[i] ?? null);
      }
      this.addPhase({
        title: phaseEntry.title,
        uom: phaseEntry?.uom,
        values: arr,
        id: phaseEntry?.id,
        subId: phaseEntry?.subId,
      });
    });
  }

  onSubmitForm() {
    if (this.addEditComponentForm.invalid) {
      console.log(this.addEditComponentForm.controls);
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditComponentForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    const formData = this.addEditComponentForm.value;

    if (this.isDocumentEdit || this.isDocumentAdd) {
      this.submitDocumentForm();
      return;
    }

    const data: any = this.isClientEdit
      ? {
          client_value_driver_category_master:
            this.valueDriverDetails?.client_value_driver_category_master,
          name: formData.name,
          challenges_label: formData.challengeHeading,
          challenges: formData.challengeDetails,
          solution_benefit_label: formData.solutionHeading,
          solution_benefit: formData.solutionDetails,
          client_vdcmc_subcomponents: [],
        }
      : {
          value_driver_category_master_id:
            this.valueDriverDetails?.value_driver_category_master_id,
          name: formData.name,
          challenges_label: formData.challengeHeading,
          challenges: formData.challengeDetails,
          solution_benefit_label: formData.solutionHeading,
          solution_benefit: formData.solutionDetails,
          product_id: formData.product,
          industry: formData.industry,
          geography: formData.geography,
          vdcmc_subcomponents: [],
        };

    const baselineSubComponents = formData?.baseline?.map(
      (baseline: any, index: number) => {
        const baselineEntry: any = {
          section_heading: 'baseline',
          temporary_id: 'BL' + (index + 1),
          formulae: baseline?.formulae?.length > 0 ? baseline?.formulae : null,
          remarks: baseline?.remark?.length > 0 ? baseline?.remark : null,
          value: baseline?.value,
          uom: baseline?.uom,
        };

        this.isClientEdit
          ? (baselineEntry.input_assumption = baseline?.title?.id)
          : (baselineEntry.input_assumption = baseline?.title?.id);

        if (this.isEdit) {
          baselineEntry.id = baseline?.id;
        }
        return baselineEntry;
      },
    );
    this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.push(...baselineSubComponents)
      : data?.vdcmc_subcomponents?.push(...baselineSubComponents);

    const totalBaseline: any = {
      section_heading: 'baseline',
      temporary_id: 'BLT',
      name: 'Baseline Value',
      uom: 3, // 3 is the id for currency (given from backend)
      formulae: this.totalBaselineFormula?.toUpperCase(),
      remarks: formData?.totalBaselineRemark,
    };

    this.isClientEdit
      ? (totalBaseline.client_input_assumption = null)
      : (totalBaseline.input_assumption = null);

    if (this.isEdit) {
      totalBaseline.id = formData?.totalBaselineId;
    }
    this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.push(totalBaseline)
      : data?.vdcmc_subcomponents?.push(totalBaseline);

    // Improvement
    const improvement: any = {
      section_heading: 'improvement',
      temporary_id: 'IM',
      name: formData?.improvementTitle,
      uom: this.gs.units?.find((unit: any) => unit?.name?.toLowerCase() === '%')
        ?.id,
      value: `${formData?.improvementValue}`,
      remarks: formData?.improvementRemark,
      input_assumption: null,
    };

    this.isClientEdit
      ? (improvement.client_input_assumption = null)
      : (improvement.input_assumption = null);

    improvement.id = formData?.improvementId;

    this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.push(improvement)
      : data?.vdcmc_subcomponents?.push(improvement);

    // Benefit
    const benefit: any = {
      section_heading: 'benefit',
      temporary_id: 'AB',
      name: 'Annual Steady State Benefit',
      uom: 3,
      value: formData?.benefitValue,
      formulae: this.benefitFormula?.toUpperCase(),
      remarks: formData?.benefitRemark,
      input_assumption: null,
    };

    this.isClientEdit
      ? (benefit.client_input_assumption = null)
      : (benefit.input_assumption = null);

    if (this.isEdit) {
      benefit.id = formData?.benefitId;
    }

    this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.push(benefit)
      : data?.vdcmc_subcomponents?.push(benefit);

    const phasingConfig: any = {
      section_heading: 'phasing',
      temporary_id: 'PC',
      name: 'Phasing Configuration',
      phasing: this.selectedPhase > 0,
    };
    if (this.isClientEdit) {
      phasingConfig.client_phasing_details = [
        {
          financial_horizon_value: this.selectedPhase,
          financial_horizon_unit: 'Years',
          phasing_config: formData?.phaseConfiguration?.map(
            (value: any) => value?.toString() + '%',
          ),
        },
      ];
      phasingConfig.id = formData?.phaseConfigurationId;
      phasingConfig.cvdcmc = formData?.clientPhasingConfigMasterId;
      phasingConfig.cvdcmcs_id = formData?.clientPhasingConfigSubId;
      phasingConfig.client_input_assumption = null;
      phasingConfig.value = null;
      phasingConfig.formulae = null;
      phasingConfig.uom = null;
      phasingConfig.remarks = null;

      phasingConfig.client_phasing_details[0].cvdcm_phasing =
        formData?.phaseConfigurationId;
      phasingConfig.client_phasing_details[0].id =
        formData?.phaseConfigurationSubId;
      phasingConfig.client_phasing_details[0].cvdcmcp_id =
        formData?.clientPhasingConfigId;
    } else {
      phasingConfig.phasing_details = [
        {
          financial_horizon_value: this.selectedPhase,
          financial_horizon_unit: 'Years',
          phasing_config: formData?.phaseConfiguration?.map(
            (value: any) => value?.toString() + '%',
          ),
        },
      ];
      if (this.isEdit) {
        phasingConfig.id = formData?.phaseConfigurationId;
        phasingConfig.phasing_details[0].vdcm_phasing =
          formData?.phaseConfigurationId;
        phasingConfig.phasing_details[0].id = formData?.phaseConfigurationSubId;
      }
    }

    this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.push(phasingConfig)
      : data?.vdcmc_subcomponents?.push(phasingConfig);

    // Annual Benefit
    const annualBenefit: any = {
      section_heading: 'phasing',
      temporary_id: 'PAB',
      name: 'Monetary Benefit',
      uom: 3, // 3 is the id for currency (given from backend)
      phasing: this.selectedPhase > 0,
    };

    if (this.isClientEdit) {
      annualBenefit.client_phasing_details = [
        {
          financial_horizon_value: this.selectedPhase,
          financial_horizon_unit: 'Years',
          formulae: formData?.annualBenefits?.map((value: string) => value?.toUpperCase()),
        },
      ];

      annualBenefit.id = formData?.annualBenefitId;
      annualBenefit.cvdcmc = formData?.clientAnnualMasterId;
      annualBenefit.cvdcmcs_id = formData?.clientAnnualSubId;
      annualBenefit.client_phasing_details[0].id = formData?.annualBenefitSubId;
      annualBenefit.client_phasing_details[0].cvdcm_phasing =
        formData?.annualBenefitId;
      annualBenefit.client_phasing_details[0].cvdcmcp_id =
        formData?.clientAnnualPhaseId;

      annualBenefit.client_input_assumption = null;
      annualBenefit.value = null;
      annualBenefit.formulae = null;
      annualBenefit.remarks = null;
    } else {
      annualBenefit.phasing_details = [
        {
          financial_horizon_value: this.selectedPhase,
          financial_horizon_unit: 'Years',
          formulae: formData?.annualBenefits?.map((value: string) => value?.toUpperCase()),
        },
      ];
      if (this.isEdit) {
        annualBenefit.id = formData?.annualBenefitId;
        annualBenefit.phasing_details[0].id = formData?.annualBenefitSubId;
        annualBenefit.phasing_details[0].vdcm_phasing =
          formData?.annualBenefitId;
      }
    }

    this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.push(annualBenefit)
      : data?.vdcmc_subcomponents?.push(annualBenefit);

    const phasingSubComponents = formData?.phases?.map(
      (phase: any, index: number) => {
        const phaseEntry: any = {
          section_heading: 'phasing',
          temporary_id: 'PH' + (index + 1),
          name: phase?.title,
          uom: phase?.uom,
          phasing: this.selectedPhase > 0,
        };

        if (this.isClientEdit) {
          phaseEntry.client_phasing_details = [
            {
              financial_horizon_value: this.selectedPhase,
              financial_horizon_unit: 'Years',
              formulae: phase?.values?.map((value: string) => value?.toUpperCase()),
            },
          ];
          phaseEntry.id = phase?.id;
          phaseEntry.cvdcmc = phase?.clientMasterId;
          phaseEntry.cvdcmcs_id = phase?.clientSubId;
          phaseEntry.client_phasing_details[0].id = phase?.subId;
          phaseEntry.client_phasing_details[0].cvdcm_phasing = phase?.id;
          phaseEntry.client_phasing_details[0].cvdcmcp_id =
            phase?.clientPhaseId;

          phaseEntry.client_input_assumption = null;
          phaseEntry.value = null;
          phaseEntry.formulae = null;
          phaseEntry.remarks = null;
        } else {
          phaseEntry.phasing_details = [
            {
              financial_horizon_value: this.selectedPhase,
              financial_horizon_unit: 'Years',
              formulae: phase?.values?.map((value: string) => value?.toUpperCase()),
            },
          ];
          if (this.isEdit) {
            phaseEntry.id = phase?.id;
            phaseEntry.vdcmcs_id = phase?.phaseSubId;
            phaseEntry.phasing_details[0].id = phase?.subId;
            phaseEntry.phasing_details[0].vdcm_phasing = phase?.id;
            phaseEntry.phasing_details[0].vdcmcp_id = phase?.phaseId;
          }
        }

        return phaseEntry;
      },
    );
    this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.push(...phasingSubComponents)
      : data?.vdcmc_subcomponents?.push(...phasingSubComponents);

    // console.log('data', data);

    if (this.isClientEdit) {
      data.cvdcmc_id = formData?.componentId;

      this.http
        .putApi(
          `${clientCategoryComponent}/${this.clientId}/${this.componentId}/update/`,
          data,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success(
              `Successfully edited client category component.`,
            );
            this.router.navigate([
              '/',
              this.globalRoutes.clients,
              this.clientRoutePaths.editClient,
              this.clientId,
              this.clientRoutePaths.viewComponent,
              this.componentId,
            ]);
          },
          error: (err: any) => {
            console.log(err);
            this.message.error(err?.error?.message ?? 'Something went wrong.');
          },
        });
    } else {
      if (this.isEdit) {
        data.vdcmc_id = formData?.componentId;

        this.http
          .putApi(
            `${this.masterApiPaths.valueDriverCategoryComponent}/${this.componentId}/update/`,
            data,
          )
          .subscribe({
            next: (res: any) => {
              this.message.success(`Successfully edited category component.`);
              this.router.navigate([
                '/',
                this.globalRoutes.masters,
                valueDriverCategoryRoute,
                'view',
                this.categoryId,
              ]);
            },
            error: (err: any) => {
              console.log(err);
              this.message.error(
                err?.error?.message ?? 'Something went wrong.',
              );
            },
          });
      } else {
        this.http
          .postApi(`${this.masterApiPaths.valueDriverCategoryComponent}/`, data)
          .subscribe({
            next: (res: any) => {
              this.message.success(
                `Successfully ${this.isEdit ? 'edited' : 'created'} category component.`,
              );
              this.router.navigate([
                '/',
                this.globalRoutes.masters,
                valueDriverCategoryRoute,
                'view',
                this.categoryId,
              ]);
            },
            error: (err: any) => {
              console.log(err);
              this.message.error(
                err?.error?.message ?? 'Something went wrong.',
              );
            },
          });
      }
    }
  }

  submitDocumentForm() {
    const formData = this.addEditComponentForm.value;

    const data: any = {
      name: formData.name,
      challenges_label: formData.challengeHeading,
      challenges: formData.challengeDetails,
      solution_benefit_label: formData.solutionHeading,
      solution_benefit: formData.solutionDetails,
      subcomponents: [],
    };

    if (this.isDocumentAdd) {
      data.document_value_driver_category = this.categoryId;
    } else {
      data.document_value_driver_category =
        this.valueDriverComponentDetails?.document_value_driver_category;
    }

    const baselineSubComponents = formData?.baseline?.map(
      (baseline: any, index: number) => {
        const baselineEntry: any = {
          section_heading: 'baseline',
          temporary_id: 'BL' + (index + 1),
          document_input_assumption: baseline?.title?.id,
          formulae: baseline?.formulae?.length > 0 ? baseline?.formulae : null,
          remarks: baseline?.remark?.length > 0 ? baseline?.remark : null,
          value: baseline?.value,
          uom: baseline?.uom,
          phasing: false,
          is_deleted: false,
        };

        if (this.isDocumentEdit) {
          baselineEntry.id = baseline?.id;
          baselineEntry.document_value_driver_category_component =
            this.componentId;
        }
        return baselineEntry;
      },
    );
    data?.subcomponents?.push(...baselineSubComponents);

    const totalBaseline: any = {
      section_heading: 'baseline',
      temporary_id: 'BLT',
      name: 'Baseline Value',
      uom: formData?.totalBaselineUom, // 3 is the id for currency (given from backend)
      formulae: this.totalBaselineFormula?.toUpperCase(),
      remarks: formData?.totalBaselineRemark,
      document_input_assumption: null,
      phasing: false,
      is_deleted: false,
    };

    if (this.isDocumentEdit) {
      totalBaseline.id = formData?.totalBaselineId;
      totalBaseline.document_value_driver_category_component = this.componentId;
    }
    data?.subcomponents?.push(totalBaseline);

    // Improvement
    const improvement: any = {
      section_heading: 'improvement',
      temporary_id: 'IM',
      name: formData?.improvementTitle,
      uom: 2,
      value: `${formData?.improvementValue}`,
      remarks: formData?.improvementRemark,
      document_input_assumption: null,
      phasing: false,
      is_deleted: false,
    };
    improvement.id = formData?.improvementId;
    if (this.isDocumentEdit) {
      improvement.document_value_driver_category_component = this.componentId;
    }
    data?.subcomponents?.push(improvement);

    // Benefit
    const benefit: any = {
      section_heading: 'benefit',
      temporary_id: 'AB',
      name: 'Annual Steady State Benefit',
      uom: formData?.benefitUom,
      value: formData?.benefitValue,
      formulae: this.benefitFormula?.toUpperCase(),
      remarks: formData?.benefitRemark,
      document_input_assumption: null,
      // "dvdccs_id": "DVDCCS083",
      phasing: false,
      is_deleted: false,
    };
    if (this.isDocumentEdit) {
      benefit.id = formData?.benefitId;
      benefit.document_value_driver_category_component = this.componentId;
    }
    data?.subcomponents?.push(benefit);

    const phasingConfig: any = {
      section_heading: 'phasing',
      temporary_id: 'PC',
      name: 'Phasing Configuration',
      phasing: this.selectedPhase > 0,
      phasing_details: [
        {
          financial_horizon_value: this.selectedPhase,
          financial_horizon_unit: 'Years',
          phasing_config: formData?.phaseConfiguration?.map(
            (value: any) => value?.toString() + '%',
          ),
        },
      ],
      is_deleted: false,
    };
    if (this.isDocumentEdit) {
      phasingConfig.id = formData?.phaseConfigurationId;
      phasingConfig.document_value_driver_category_component = this.componentId;
      phasingConfig.phasing_details[0].dvdcm_phasing =
        formData?.phaseConfigurationId;
      phasingConfig.phasing_details[0].id = formData?.phaseConfigurationSubId;
    }
    data?.subcomponents?.push(phasingConfig);

    // Annual Benefit
    const annualBenefit: any = {
      section_heading: 'phasing',
      temporary_id: 'PAB',
      name: 'Monetary Benefit',
      uom: formData?.annualBenefitUom, // 3 is the id for currency (given from backend)
      phasing: this.selectedPhase > 0,
      phasing_details: [
        {
          financial_horizon_value: this.selectedPhase,
          financial_horizon_unit: 'Years',
          formulae: formData?.annualBenefits?.map((value: string) => value?.toUpperCase()),
        },
      ],
    };
    if (this.isDocumentEdit) {
      annualBenefit.id = formData?.annualBenefitId;
      annualBenefit.phasing_details[0].id = formData?.annualBenefitSubId;
      annualBenefit.phasing_details[0].dvdcm_phasing =
        formData?.annualBenefitId;
    }
    data?.subcomponents?.push(annualBenefit);

    const phasingSubComponents = formData?.phases?.map(
      (phase: any, index: number) => {
        const phaseEntry: any = {
          section_heading: 'phasing',
          temporary_id: 'PH' + (index + 1),
          name: phase?.title,
          uom: phase?.uom,
          phasing: this.selectedPhase > 0,
          phasing_details: [
            {
              financial_horizon_value: this.selectedPhase,
              financial_horizon_unit: 'Years',
              formulae: phase?.values?.map((value: string) => value?.toUpperCase()),
            },
          ],
        };
        if (this.isDocumentEdit) {
          phaseEntry.id = phase?.id;
          phaseEntry.phasing_details[0].id = phase?.subId;
          phaseEntry.phasing_details[0].dvdcm_phasing = phase?.id;
        }
        return phaseEntry;
      },
    );
    data?.subcomponents?.push(...phasingSubComponents);

    if (this.isDocumentEdit) {
      data.id = formData?.componentId;
      data.dvdcc_id = this.valueDriverComponentDetails?.dvdcc_id;

      console.log(data);

      this.http
        .putApi(
          `${documentsApiPaths.documentValueDriversComponent}/${this.documentId}/${this.componentId}/update/`,
          data,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success(`Successfully edited document component.`);

            if (this.isClientAdmin) {
              this.router.navigate(
                [
                  '/' +
                    this.globalRoutes.client_admin +
                    '/' +
                    this.globalRoutes.documents +
                    '/' +
                    clientAdminRoutePaths.editDocument +
                    '/' +
                    this.documentId,
                ],
                { queryParams: { tab: 3 } },
              );
            } else {
              this.router.navigate(
                [
                  '/',
                  this.globalRoutes.documents,
                  documentRoutePaths.editDocument,
                  this.documentId,
                ],
                { queryParams: { tab: 3 } },
              );
            }
          },
          error: (err: any) => {
            console.log(err);
            this.message.error(err?.error?.message ?? 'Something went wrong.');
          },
        });
    } else {
      data.industry = [formData.industry];
      data.geography = [formData.geography];

      this.http
        .postApi(
          `${documentsApiPaths.documentValueDriversComponent}/${this.documentId}/create/`,
          data,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success(`Successfully created document component.`);
            if (this.isClientAdmin) {
              this.router.navigate(
                [
                  '/' +
                    this.globalRoutes.client_admin +
                    '/' +
                    this.clientAdminId +
                    '/' +
                    clientAdminRoutePaths.editDocument +
                    '/' +
                    this.documentId,
                ],
                { queryParams: { tab: 3 } },
              );
            } else {
              this.router.navigate(
                [
                  '/',
                  this.globalRoutes.documents,
                  documentRoutePaths.editDocument,
                  this.documentId,
                ],
                { queryParams: { tab: 3 } },
              );
            }
          },
          error: (err: any) => {
            console.log(err);
            this.message.error(err?.error?.message ?? 'Something went wrong.');
          },
        });
    }
  }

  searchChange$ = new BehaviorSubject('');
  onSearchInputAssumption(text: string) {
    const data: any = {};

    if (this.isDocumentAdd || this.isDocumentEdit) {
      data['list'] = 'assumptions';
      data['document_id'] = this.documentId;
      data['dvdc_id'] = this.isDocumentAdd
        ? this.categoryId
        : this.valueDriverComponentDetails?.dvdc_id;
      data['name'] = text;

      return this.http.getApi(`uom-assumptions/`, data);
    } else {
      data['product'] = this.addEditComponentForm?.get('product')?.value;
      this.addEditComponentForm?.get('industry')?.value
        ? (data['industry[]'] =
            this.addEditComponentForm?.get('industry')?.value)
        : null;
      this.addEditComponentForm?.get('geography')?.value
        ? (data['geography[]'] =
            this.addEditComponentForm?.get('geography')?.value)
        : null;
      data['name'] = text;

      return this.http.getApi(
        `${this.masterApiPaths.search_input_assumptions}`,
        data,
      );
    }
  }

  onSearch(value: string): void {
    this.searchChange$.next(value);
  }

  onClickAddAssumption() {
    this.assumptionForm.reset();
    if (this.isDocumentAdd || this.isDocumentEdit) {
      this.assumptionForm.get('industry')?.clearValidators();
      this.assumptionForm
        .get('industry')
        ?.updateValueAndValidity({ onlySelf: true });
      this.assumptionForm.get('geography')?.clearValidators();
      this.assumptionForm
        .get('geography')
        ?.updateValueAndValidity({ onlySelf: true });
      this.assumptionForm.get('product')?.clearValidators();
      this.assumptionForm
        .get('product')
        ?.updateValueAndValidity({ onlySelf: true });
    } else {
      this.assumptionForm.patchValue({
        industry: this.addEditComponentForm.get('industry')?.value ?? [],
        geography: this.addEditComponentForm.get('geography')?.value ?? [],
        product: this.addEditComponentForm.get('product')?.value
          ? [this.addEditComponentForm.get('product')?.value]
          : [],
      });
    }

    this.isAddEditAssumptionModalVisible = true;
  }

  onAddAssumption() {
    if (this.assumptionForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.assumptionForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    if (this.isDocumentAdd || this.isDocumentEdit) {
      this.onAddDocumentAssumption();
      return;
    }

    const data = this.assumptionForm.value;

    this.http
      .postApi(`${this.masterApiPaths.get_input_assumptions}`, data)
      .subscribe({
        next: (res: any) => {
          this.message.success('Input Assumption created successfully');
          this.searchChange$.next('');
          this.isAddEditAssumptionModalVisible = false;
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(err?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onAddDocumentAssumption() {
    const formValue = this.assumptionForm.value;

    const data: any = {
      name: formValue.name,
      uom: formValue.uom,
      document_value: formValue.value,
      dvdc_id: this.isDocumentAdd
        ? this.categoryId
        : this.valueDriverComponentDetails?.dvdc_id,
    };

    this.http.postApi(`${documentsApiPaths.documentInputAssumptions}/create/`, data).subscribe({
      next: (res: any) => {
        this.message.success('Assumption added successfully');
        this.searchChange$.next('');
        this.onModalClose();
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(err?.error?.message ?? 'Something went wrong');
      },
    });
  }

  onModalClose() {
    this.isAddEditAssumptionModalVisible = false;
    this.isRemarkModalVisible = false;
    this.remark = '';
    this.selectedRemarkControl = undefined;
  }

  onClickRemark(
    type: 'baseline' | 'totalBaseline' | 'improvement' | 'benefit',
    index: number = 0,
  ) {
    if (type === 'baseline') {
      this.selectedRemarkControl = this.baseline.at(index)?.get('remark');
    } else if (type === 'totalBaseline') {
      this.selectedRemarkControl = this.addEditComponentForm.get(
        'totalBaselineRemark',
      );
    } else if (type === 'improvement') {
      this.selectedRemarkControl =
        this.addEditComponentForm.get('improvementRemark');
    } else {
      this.selectedRemarkControl =
        this.addEditComponentForm.get('benefitRemark');
    }

    this.remark = this.selectedRemarkControl?.value;

    this.isRemarkModalVisible = true;
  }

  onSaveRemark() {
    this.selectedRemarkControl?.patchValue(this.remark);
    this.onModalClose();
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
            clientAdminRoutePaths.editDocument +
            '/' +
            this.documentId,
        ],
        { queryParams: { tab: 3 } },
      );
    } else if (this.isDocumentAdd || this.isDocumentEdit) {
      if (this.isDocumentEdit) {
        this.router.navigate([
          '/',
          this.globalRoutes.documents,
          documentRoutePaths.editDocument,
          this.documentId,
          documentRoutePaths.viewComponent,
          this.componentId,
        ]);
      } else {
        this.router.navigate(
          [
            '/',
            this.globalRoutes.documents,
            documentRoutePaths.editDocument,
            this.documentId,
          ],
          { queryParams: { tab: 3 } },
        );
      }
    } else if (this.isClientEdit) {
      this.router.navigate([
        '/',
        this.globalRoutes.clients,
        this.clientRoutePaths.editClient,
        this.clientId,
        this.clientRoutePaths.viewComponent,
        this.componentId,
      ]);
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

  totalBaselineComputedValue: any = '';
  async calculateAllEquations() {
    await this.calculateEquationFormula(
      this.totalBaselineFormula,
      'totalBaseline',
    );
    await this.calculateEquationFormula(this.benefitFormula, 'benefit');
  }

  async calculateEquationFormula(
    equation: string,
    type:
      | 'totalBaseline'
      | 'benefit'
      | 'phasingConfig'
      | 'phase'
      | 'annualBenefit',
    index?: number,
  ) {
    const variables = this.getVariableValues();
    if (equation.startsWith('=')) {
      equation = equation.substring(1);
    }

    const result =
      Math.round((await this.solveEquation(equation, variables)) * 100) / 100 ??
      0;
    // console.log(type, result, equation, variables);
    if (type === 'totalBaseline') {
      this.totalBaselineComputedValue = result;
    } else if (type === 'benefit') {
      this.addEditComponentForm.get('benefitValue')?.patchValue(result);
    }
  }

  async solveEquation(
    equation: string,
    variables: { [key: string]: number },
  ): Promise<number> {
    return new Promise<number>((resolve, reject) => {
      for (const key in variables) {
        if (variables.hasOwnProperty(key)) {
          equation = equation.replace(
            new RegExp(key, 'g'),
            variables[key].toString(),
          );
        }
      }

      try {
        resolve(eval(equation));
      } catch (error) {
        reject(0);
      }
    });
  }

  getVariableValues(): { [key: string]: number } {
    const variables: { [key: string]: number } = {};

    this.baseline.controls.forEach((control, index) => {
      const uom = control.get('uom')?.value;
      let value = control.get('value')?.value;

      if (uom === 2) {
        value = value / 100;
      }
      variables[`BL${index + 1}`] = value ?? 0;
    });

    variables['BLT'] = this.totalBaselineComputedValue ?? 0;
    variables['IM'] =
      (this.addEditComponentForm.get('improvementValue')?.value ?? 0) / 100;
    variables['AB'] = this.addEditComponentForm.get('benefitValue')?.value ?? 0;

    return variables;
  }

  currentInputSegment: string = '';
  onInputFormula(formula: string): void {
    const segments = formula.split(/(\d+\.?\d*)|([()+\-*/=^])/g);
    this.currentInputSegment = segments[segments.length - 1].toUpperCase();

    this.filteredAutoCompleteOptions = this.autoCompleteOptions.filter(
      (option) => option.toUpperCase().startsWith(this.currentInputSegment),
    );
  }

  totalBaselineFormula: string = '';
  benefitFormula: string = '';
  selectOption(
    option: string,
    type:
      | 'totalBaseline'
      | 'benefit'
      | 'phaseConfiguration'
      | 'phase'
      | 'annualBenefit',
    index?: number,
  ): void {
    let formula: string = '';
    if (type === 'totalBaseline') {
      formula =
        this.addEditComponentForm.get('totalBaselineFormula')?.value ?? '';
    } else if (type === 'benefit') {
      formula = this.addEditComponentForm.get('benefitFormulae')?.value ?? '';
    } else if (type === 'phaseConfiguration') {
      formula = this.phaseConfiguration.at(<number>index)?.value ?? '';
    } else if (type === 'phase') {
      formula =
        (this.phases.at(0).get('values') as FormArray).at(<number>index)
          ?.value ?? '';
    } else {
      formula = this.annualBenefits.at(<number>index).value ?? '';
    }

    formula = formula.toUpperCase();
    let segments: string[] = formula.split(/(\d+\.?\d*)|([()+\-*/=^])/g);
    segments[segments.length - 1] = option; // Replace last segment with full option
    let newFormula = segments.join(''); // Add space for new input

    if (type === 'totalBaseline') {
      this.addEditComponentForm
        .get('totalBaselineFormula')
        ?.patchValue(newFormula);
      this.totalBaselineFormula = newFormula;
    } else if (type === 'benefit') {
      this.addEditComponentForm.get('benefitFormulae')?.patchValue(newFormula);
      this.benefitFormula = newFormula;
    } else if (type === 'phaseConfiguration') {
      this.phaseConfiguration.at(<number>index)?.patchValue(newFormula);
    } else if (type === 'phase') {
      (this.phases.at(0).get('values') as FormArray)
        .at(<number>index)
        ?.patchValue(newFormula);
    } else {
      this.annualBenefits.at(<number>index)?.patchValue(newFormula);
    }

    this.calculateAllEquations();

    this.filteredAutoCompleteOptions = []; // Clear suggestions after selection
  }

  protected readonly console = console;
}
