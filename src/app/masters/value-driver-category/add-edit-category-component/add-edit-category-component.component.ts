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

  protected readonly globalRoutes = new RoutePaths();
  protected readonly clientRoutePaths = new ClientRoutePaths();
  private readonly masterApiPaths = new MastersApiPaths();

  categoryName: string = 'Operational Efficiency';
  categoryId!: number;

  isEdit: boolean = false;
  subCategoryId!: number;
  subCategoryName: string = 'Rationalize Existing Systems';

  isClientEdit: boolean = false;
  clientId!: number;
  clientDetails: any;

  addSubComponentForm!: FormGroup;

  selectedPhase: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 = 3;
  selectedPhaseArray: any[] = [null, null, null];
  phaseOptions = [1, 2, 3, 4, 5, 6, 7];
  phasingConfigValues: any[] = [];

  inputAssumptions: any[] = [];

  isAddEditAssumptionModalVisible: boolean = false;
  assumptionForm!: FormGroup;

  isRemarkModalVisible: boolean = false;
  remark: string = '';
  // To store the form control current editable remark
  selectedRemarkControl: any;

  constructor(@Inject(QUILL_CONFIG_TOKEN) config: QuillConfig) {}

  ngOnInit() {
    this.addSubComponentForm = this.createForm();
    this.onChangePhase(7);

    // Checking for valid route params
    this.route.params.subscribe((route) => {
      if (this.router.url.includes(this.clientRoutePaths.editClient)) {
        if (isNaN(+route['id']) || isNaN(+route['component-id'])) {
          this.message.error('Invalid Operation');
          this.router.navigate(['/', this.globalRoutes.clients]);
          return;
        }

        this.isClientEdit = true;
        this.clientId = +route['id'];
        this.subCategoryId = +route['component-id'];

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
            routerLink: `/${this.globalRoutes.clients}/${this.clientRoutePaths.viewClient}/${this.clientId}/${this.clientRoutePaths.viewComponent}/${this.subCategoryId}`,
          },
          {
            title: 'Edit',
          },
        ];
        this.gs.gOptions = [];

        this.getClientDetails();
        this.getClientComponentDetails();
        return;
      }

      this.categoryId = +route['category-id'];

      this.isEdit = !!route['sub-category-id'];
      this.subCategoryId = +route['sub-category-id'];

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
            routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/view/${this.subCategoryId}`,
          },
          {
            title: 'Edit',
          },
        );

        // Fetching Category Component details to patch the form
        this.getCategoryComponentDetails();
      } else {
        this.gs.breadcrumbs.push({
          title: 'Add Value Driver Component',
        });

        // this is to save have config values if we're not in edit mode or
        this.phasingConfigValues = [null, null, null, null, null, null, null];

        this.onAddBaselineField();
      }

      this.gs.gOptions = [];

      this.getValueDriverCategoryDetails();
    });

    // Fetching Category Details
    this.getLists();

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
          this.message.error(error?.error?.message ?? 'Something went wrong');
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

          if (!this.isEdit) {
            this.addSubComponentForm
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
        `${clientCategoryComponent}/${this.clientId}/${this.subCategoryId}/`,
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

  getLists() {
    this.gs.getProductList();
    this.gs.getIndustryList();
    this.gs.getGeographyList();
    this.gs.getUnits();
  }

  valueDriverComponentDetails: any;
  getCategoryComponentDetails() {
    this.http
      .getApi(
        `${this.masterApiPaths.valueDriverCategoryComponent}/${this.subCategoryId}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.valueDriverComponentDetails = res?.data;
          this.patchForm(res?.data);

          this.gs.breadcrumbs[1].title = res?.data?.name;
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
      // totalBaselineUom: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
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
      ]),
      improvementRemark: new FormControl<string | undefined>(undefined, []),
      benefitId: new FormControl<string | undefined>(undefined, []),
      // benefitUom: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
      benefitValue: new FormControl<string | undefined>(undefined, []),
      benefitFormulae: new FormControl<string | undefined>(undefined, []),
      benefitRemark: new FormControl<string | undefined>(undefined, []),
      phase: new FormControl<0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | undefined>(7, [
        Validators.required,
      ]),
      phaseConfigurationId: new FormControl(undefined, []),
      phaseConfigurationSubId: new FormControl(undefined, []),
      clientPhasingConfigId: new FormControl(undefined, []),
      clientPhasingConfigMasterId: new FormControl(undefined, []),
      clientPhasingConfigSubId: new FormControl(undefined, []),
      phaseConfiguration: this.fb.array([]),
      phases: this.fb.array([]),
      annualBenefitId: new FormControl(undefined, []),
      annualBenefitSubId: new FormControl(undefined, []),
      clientAnnualMasterId: new FormControl(undefined, []),
      clientAnnualSubId: new FormControl(undefined, []),
      clientAnnualPhaseId: new FormControl(undefined, []),
      // annualBenefitUom: new FormControl<string | undefined>(
      //   { value: undefined, disabled: true },
      //   [Validators.required],
      // ),
      annualBenefitValue: new FormControl<string | undefined>(
        { value: undefined, disabled: true },
        [Validators.required],
      ),
      annualBenefits: this.fb.array([]),
    });
  }

  // Form Getters
  get baseline() {
    return this.addSubComponentForm.get('baseline') as FormArray;
  }

  get phaseConfiguration() {
    return this.addSubComponentForm.get('phaseConfiguration') as FormArray;
  }

  get phases() {
    return this.addSubComponentForm.get('phases') as FormArray;
  }

  get annualBenefits() {
    return this.addSubComponentForm.get('annualBenefits') as FormArray;
  }

  getValuesArray(phaseIndex: number): FormArray {
    const phaseGroup = this.phases.at(phaseIndex) as FormGroup;
    return phaseGroup.get('values') as FormArray;
  }

  // Patch Form
  patchForm(data: any) {
    this.addSubComponentForm.patchValue({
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

    this.addSubComponentForm?.patchValue({
      industry: industryList,
    });
    if (this.isClientEdit) {
      this.addSubComponentForm?.get('industry')?.disable();
      this.addSubComponentForm?.get('geography')?.disable();
    }

    const geographyList: any[] =
      this.valueDriverComponentDetails?.geography?.map(
        (geography: any) => geography?.geography_id,
      );

    this.addSubComponentForm?.patchValue({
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
              id: baseline?.client_input_assumption?.id,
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
    this.addSubComponentForm.patchValue({
      totalBaselineId: totalBaseline?.id,
      totalBaselineUom: totalBaseline?.uom?.id,
      totalBaselineFormula: totalBaseline?.formulae,
      totalBaselineRemark: totalBaseline?.remarks,
    });
    this.calculateBaselineEquation(totalBaseline?.formulae);

    // Patch Benefit
    const benefit = this.isClientEdit
      ? (data?.client_vdcmc_subcomponents?.filter(
          (item: any) => item.section_heading === 'benefit',
        )[0] ?? {})
      : (data?.vdcmc_subcomponents?.filter(
          (item: any) => item.section_heading === 'benefit',
        )[0] ?? {});
    this.addSubComponentForm.patchValue({
      benefitId: benefit?.id,
      benefitUom: benefit?.uom?.id,
      benefitValue: benefit?.value,
      benefitFormulae: benefit?.formulae,
      benefitRemark: benefit?.remarks,
    });

    // Patch Improvement
    const improvement = this.isClientEdit
      ? (data?.client_vdcmc_subcomponents?.filter(
          (item: any) => item.section_heading === 'improvement',
        )[0] ?? {})
      : (data?.vdcmc_subcomponents?.filter(
          (item: any) => item.section_heading === 'improvement',
        )[0] ?? {});
    this.addSubComponentForm.patchValue({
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
    this.addSubComponentForm.get('phase')?.patchValue(phaseValue);

    this.phasingConfigValues = this.isClientEdit
      ? phaseConfiguration?.client_phasing_details[0]?.phasing_config?.map(
          (value: string | number) =>
            value ? value?.toString().replace('%', '') : undefined,
        )
      : phaseConfiguration?.phasing_details[0]?.phasing_config?.map(
          (value: string | number) =>
            value ? value?.toString().replace('%', '') : undefined,
        );

    this.addSubComponentForm.patchValue({
      phaseConfigurationId: phaseConfiguration?.id,
      phaseConfigurationSubId: this.isClientEdit
        ? phaseConfiguration?.client_phasing_details[0]?.id
        : phaseConfiguration?.phasing_details[0]?.id,
      phaseConfiguration: this.phasingConfigValues,
    });

    if (this.isClientEdit) {
      this.addSubComponentForm.patchValue({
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
    this.addSubComponentForm.patchValue({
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
      this.addSubComponentForm.patchValue({
        clientAnnualMasterId: annualBenefit?.cvdcmc,
        clientAnnualSubId: annualBenefit?.cvdcmcs_id,
        clientAnnualPhaseId:
          annualBenefit?.client_phasing_details[0]?.cvdcmcp_id,
      });
    }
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
  onAddBaselineField(data?: {
    title: any;
    uom: string;
    value?: string;
    formulae?: string;
    remark?: string;
    id?: number;
  }) {
    const control = this.fb.group({
      id: [data?.id ?? undefined, []],
      title: [data?.title ?? undefined, [Validators.required]],
      uom: [data?.uom ?? undefined, [Validators.required]],
      value: [data?.value ?? undefined, []],
      formulae: [data?.formulae ?? undefined, []],
      remark: [data?.remark ?? undefined, []],
    });

    this.baseline.push(control);
  }

  // On Remove Baseline point
  onRemoveField(type: 'baseline' | 'improvement' | 'benefit', index: number) {
    if (type === 'baseline') this.baseline.removeAt(index);
  }

  // Create a phase (a FormGroup with 'title' and 'values')
  createPhase(data: any): FormGroup {
    return this.fb.group({
      id: [data?.id ?? undefined, []],
      title: [data?.title ?? undefined, [Validators.required]],
      uom: [data?.uom ?? undefined, [Validators.required]],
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

    console.log(data?.values);
    console.log(formData.values);

    this.phases.push(this.createPhase(formData));
  }

  // Remove a phase
  onRemovePhase(index: number) {
    this.phases.removeAt(index);
  }

  onChangePhase(phase: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7) {
    this.selectedPhase = phase;
    // this.addSubComponentForm.get('phase')?.patchValue(phase);
    this.selectedPhaseArray = [];

    const phaseConfigurationValues = this.phaseConfiguration.value;
    const phasesValue = this.phases.value;
    const annualBenefitValues = this.annualBenefits.value;

    this.phaseConfiguration.clear();
    this.phases.clear();
    this.annualBenefits.clear();

    for (let i = 0; i < phase; i++) {
      if (i > 2) {
        this.selectedPhaseArray.push(i);
      }
      this.phaseConfiguration.push(
        new FormControl(phaseConfigurationValues[i] ?? undefined, [
          Validators.required,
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
    if (this.addSubComponentForm.invalid) {
      console.log(this.addSubComponentForm.controls);
      this.gs.markAllFieldsAsDirtyAndTouched(this.addSubComponentForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    const formData = this.addSubComponentForm.value;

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
          input_assumption: baseline?.title?.id,
          formulae: baseline?.formulae?.length > 0 ? baseline?.formulae : null,
          remarks: baseline?.remark?.length > 0 ? baseline?.remark : null,
          value: baseline?.value,
          uom: baseline?.uom,
        };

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
      formulae: formData?.totalBaselineFormula,
      remarks: formData?.totalBaselineRemark,
      input_assumption: null,
    };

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
    improvement.id = formData?.improvementId;
    this.isClientEdit
      ? data?.client_vdcmc_subcomponents?.push(improvement)
      : data?.vdcmc_subcomponents?.push(improvement);

    // Benefit
    const benefit: any = {
      section_heading: 'benefit',
      temporary_id: 'AB',
      name: 'Annual Benefit',
      uom: 3,
      value: formData?.benefitValue,
      formulae: formData?.benefitFormulae,
      remarks: formData?.benefitRemark,
      input_assumption: null,
    };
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
      name: 'Annual Benefit',
      uom: 3, // 3 is the id for currency (given from backend)
      phasing: this.selectedPhase > 0,
    };

    if (this.isClientEdit) {
      annualBenefit.client_phasing_details = [
        {
          financial_horizon_value: this.selectedPhase,
          financial_horizon_unit: 'Years',
          formulae: formData?.annualBenefits,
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
          formulae: formData?.annualBenefits,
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
              formulae: phase?.values,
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
              formulae: phase?.values,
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
          `${clientCategoryComponent}/${this.clientId}/${this.subCategoryId}/update/`,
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
              this.subCategoryId,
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
            `${this.masterApiPaths.valueDriverCategoryComponent}/${this.subCategoryId}/update/`,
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

  searchChange$ = new BehaviorSubject('');
  onSearchInputAssumption(text: string) {
    const data: any = {};
    data['product'] = this.addSubComponentForm?.get('product')?.value;
    this.addSubComponentForm?.get('industry')?.value
      ? (data['industry[]'] = this.addSubComponentForm?.get('industry')?.value)
      : null;
    this.addSubComponentForm?.get('geography')?.value
      ? (data['geography[]'] =
          this.addSubComponentForm?.get('geography')?.value)
      : null;
    data['name'] = text;

    return this.http.getApi(
      `${this.masterApiPaths.search_input_assumptions}`,
      data,
    );
  }

  onSearch(value: string): void {
    this.searchChange$.next(value);
  }

  onClickAddAssumption() {
    this.assumptionForm = this.createAssumptionForm();
    this.isAddEditAssumptionModalVisible = true;
  }

  createAssumptionForm(data?: any) {
    return this.fb.group({
      name: [undefined, [Validators.required]],
      value: [undefined, [Validators.required]],
      uom: [undefined, [Validators.required]],
      industry: [
        [...this.addSubComponentForm.get('industry')?.value],
        [Validators.required],
      ],
      geography: [
        [...this.addSubComponentForm.get('geography')?.value],
        [Validators.required],
      ],
      product: [
        [this.addSubComponentForm.get('product')?.value],
        [Validators.required],
      ],
    });
  }

  onAddAssumption() {
    if (this.assumptionForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.assumptionForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    const data = this.assumptionForm.value;

    this.http
      .postApi(`${this.masterApiPaths.get_input_assumptions}`, data)
      .subscribe({
        next: (res: any) => {
          this.message.success('Input Assumption created successfully');
          this.isAddEditAssumptionModalVisible = false;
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
      this.selectedRemarkControl = this.addSubComponentForm.get(
        'totalBaselineRemark',
      );
    } else if (type === 'improvement') {
      this.selectedRemarkControl =
        this.addSubComponentForm.get('improvementRemark');
    } else {
      this.selectedRemarkControl =
        this.addSubComponentForm.get('benefitRemark');
    }

    this.remark = this.selectedRemarkControl?.value;

    this.isRemarkModalVisible = true;
  }

  onSaveRemark() {
    this.selectedRemarkControl?.patchValue(this.remark);
    this.onModalClose();
  }

  totalBaselineComputedValue: any = '';
  calculateBaselineEquation(equation: string) {
    if (!equation.startsWith('=')) {
      this.totalBaselineComputedValue = '';
      return;
    }

    const dataArray = this.baseline.value;
    console.log(dataArray);

    // Remove the '=' sign from the equation
    const expression = equation.slice(1);

    // Split the equation into tokens (operands and operators)
    const tokens = expression.split(/([+\-*/])/);

    let result = 0;
    let currentOperator = '+'; // Initialize with a default operator

    // Helper function to get the value of an operand
    const getValue = (operand: string) => {
      if (operand.startsWith('BL') && !operand.startsWith('BLT')) {
        const index = parseInt(operand.slice(2), 10) - 1;
        const item = dataArray[index];

        if (!item) {
          return 0;
        }

        const unitName = this.gs.units?.find(
          (unit: any) => unit.id === item.uom,
        )?.name;
        if (unitName === '%') {
          return +item?.value / 100;
        } else {
          return +item?.value;
        }
      } else if (!isNaN(+operand)) {
        return +operand;
      } else {
        this.totalBaselineComputedValue = '';
        return 0;
      }
    };

    // Process each token in the equation
    tokens.forEach((token: string) => {
      token = token.trim();

      if (['+', '-', '*', '/'].includes(token)) {
        currentOperator = token; // Update the current operator
      } else if (token) {
        const value = getValue(token);

        if (!value) {
          this.totalBaselineComputedValue = '';
          return;
        }

        // Perform the calculation based on the current operator
        switch (currentOperator) {
          case '+':
            result += value;
            break;
          case '-':
            result -= value;
            break;
          case '*':
            result *= value;
            break;
          case '/':
            if (value === 0) {
              this.totalBaselineComputedValue = '';
              return;
            }
            result /= value;
            break;
        }
      }
    });

    // return result+'';
    // console.log(result);
    this.totalBaselineComputedValue = result;
  }
}
