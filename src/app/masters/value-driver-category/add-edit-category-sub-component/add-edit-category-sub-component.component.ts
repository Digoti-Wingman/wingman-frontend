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

@Component({
  selector: 'app-add-edit-category-sub-component',
  templateUrl: './add-edit-category-sub-component.component.html',
  styleUrl: './add-edit-category-sub-component.component.scss',
})
export class AddEditCategorySubComponentComponent implements OnInit {
  private readonly http = inject(HttpService);
  private readonly fb = inject(FormBuilder);
  protected readonly gs = inject(GlobalService);
  private readonly message = inject(NzMessageService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly globalRoutes = new RoutePaths();
  private readonly masterApiPaths = new MastersApiPaths();

  categoryName: string = 'Operational Efficiency';
  categoryId!: number;

  isEdit: boolean = false;
  subCategoryId!: number;
  subCategoryName: string = 'Rationalize Existing Systems';

  addSubComponentForm!: FormGroup;
  heading1PointList: string[] = [];
  heading2PointList: string[] = [];

  selectedPhase: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 = 3;
  selectedPhaseArray: any[] = [null, null, null];
  phaseOptions = [1, 2, 3, 4, 5, 6, 7];

  uomOptions: Array<{ label: string; value: string }> = [
    { value: '1', label: '$' },
    { value: '2', label: '₹' },
  ];

  inputAssumptions: any[] = [];

  constructor(@Inject(QUILL_CONFIG_TOKEN) config: QuillConfig) {}

  ngOnInit() {
    this.addSubComponentForm = this.createForm();

    // Checking for valid route params
    this.route.params.subscribe((route) => {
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

        this.onAddField('baseline');
      }
      this.onChangePhase(7);

      this.gs.g_options = [];
    });

    // Fetching Category Details
    this.getValueDriverCategoryDetails();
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

          this.addSubComponentForm
            ?.get('product')
            ?.patchValue(res?.data?.category_product_id);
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
      challengeHeading: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      challengeDetails: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      solutionHeading: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      solutionDetails: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      baseline: this.fb.array([]),
      totalBaselineUom: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      totalBaselineFormula: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      totalBaselineRemark: new FormControl<string | undefined>(undefined, []),
      improvementTitle: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      improvementValue: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      improvementRemark: new FormControl<string | undefined>(undefined, []),
      benefitUom: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      benefitValue: new FormControl<string | undefined>(undefined, []),
      benefitFormulae: new FormControl<string | undefined>(undefined, []),
      benefitRemark: new FormControl<string | undefined>(undefined, []),
      phase: new FormControl<0 | 1 | 2 | 3 | 4 | 5 | undefined>(undefined, [
        Validators.required,
      ]),
      phaseConfiguration: this.fb.array([]),
      phases: this.fb.array([]),
      annualBenefitUom: new FormControl<string | undefined>(
        { value: undefined, disabled: true },
        [Validators.required],
      ),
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
      name: data?.name,
      challengeHeading: data?.challenges_label,
      challengeDetails: { ops: [{ insert: data?.challenges }] },
      solutionHeading: data?.solution_benefit_label,
      solutionDetails: { ops: [{ insert: data?.solution_benefit }] },
      product: data?.product?.product_id,
    });

    const industryList: any[] = this.valueDriverComponentDetails?.industry?.map(
      (industry: any) => industry?.industry_id,
    );

    this.addSubComponentForm?.patchValue({
      industry: industryList,
    });

    const geographyList: any[] =
      this.valueDriverComponentDetails?.geography?.map(
        (geography: any) => geography?.geography_id,
      );

    this.addSubComponentForm?.patchValue({
      geography: geographyList,
    });

    // Patch Baselines
    const baselines = data?.vdcmc_subcomponents?.filter(
      (item: any) =>
        item.section_heading === 'baseline' && item.temporary_id !== 'BLT',
    );

    baselines
      .map((baseline: any) => {
        const inputAssumption = {
          id: baseline?.input_assumption_details?.id,
          name: baseline?.input_assumption_details?.name,
          value: baseline?.input_assumption_details?.value,
          uom: baseline?.input_assumption_details?.uom,
        };
        this.inputAssumptions.push(inputAssumption);

        return {
          title: inputAssumption,
          uom: baseline?.uom?.id,
          value: baseline?.value,
          formulae: baseline?.formulae,
          remark: baseline?.remarks,
        };
      })
      .forEach((baseline: any) => {
        this.onAddField('baseline', baseline);
      });

    // Patch Total Baseline
    const totalBaseline = data?.vdcmc_subcomponents?.find(
      (item: any) =>
        item.section_heading === 'baseline' && item.temporary_id === 'BLT',
    );
    this.addSubComponentForm.patchValue({
      totalBaselineUom: totalBaseline?.uom?.id,
      totalBaselineFormula: totalBaseline?.formulae,
      totalBaselineRemark: totalBaseline?.remarks,
    });

    // Patch Benefit
    const benefit =
      data?.vdcmc_subcomponents?.filter(
        (item: any) => item.section_heading === 'benefit',
      )[0] ?? {};
    this.addSubComponentForm.patchValue({
      benefitUom: benefit?.uom?.id,
      benefitValue: benefit?.value,
      benefitFormulae: benefit?.formulae,
      benefitRemark: benefit?.remarks,
    });

    // Patch Improvement
    const improvement =
      data?.vdcmc_subcomponents?.filter(
        (item: any) => item.section_heading === 'improvement',
      )[0] ?? {};
    this.addSubComponentForm.patchValue({
      improvementTitle: improvement?.name,
      improvementValue: +improvement?.value?.toString()?.replace('%', ''),
      improvementRemark: improvement?.remarks,
    });

    this.addSubComponentForm.get('phase')?.patchValue(7);

    // Patch Phasing Configuration
    const phaseConfiguration = data?.vdcmc_subcomponents?.find(
      (item: any) =>
        item.section_heading === 'phasing' && item.temporary_id === 'PC',
    );
    this.addSubComponentForm.patchValue({
      phaseConfiguration:
        phaseConfiguration?.phasing_details[0]?.phasing_config?.map(
          (value: string) => +value.replace('%', ''),
        ),
    });

    const phases = data?.vdcmc_subcomponents?.filter(
      (item: any) =>
        item.section_heading === 'phasing' &&
        item.temporary_id !== 'PC' &&
        item.temporary_id !== 'PAB',
    );
    phases.forEach((phase: any) => {
      const values = phase?.phasing_details[0]?.formulae;
      this.addPhase(phase?.name, values, phase?.uom?.id);
    });

    // Patch Phasing Annual Benefit
    const annualBenefit = data?.vdcmc_subcomponents?.find(
      (item: any) =>
        item.section_heading === 'phasing' && item.temporary_id === 'PAB',
    );
    this.addSubComponentForm.patchValue({
      annualBenefits: annualBenefit?.phasing_details[0]?.formulae,
    });
  }

  // On Add Baseline point
  onAddField(
    type: 'baseline' | 'phase' | 'benefit',
    data?: {
      title: any;
      uom: string;
      value?: string;
      formulae?: string;
      remark?: string;
    },
  ) {
    let uom: string;
    if (type === 'baseline') uom = 'inr';
    else uom = '%';

    const titleControl = new FormControl<any>(data?.title ?? undefined, [
      Validators.required,
    ]);

    const uomControl = new FormControl<string | undefined>(
      data?.uom ?? undefined,
      [Validators.required],
    );

    const valueControl = new FormControl<string | undefined>(
      data?.value ?? undefined,
      [],
    );

    const formulaControl = new FormControl<string | undefined>(
      data?.formulae ?? undefined,
      [],
    );

    const remarkControl = new FormControl<string | undefined>(
      data?.remark ?? undefined,
      [],
    );

    const control = this.fb.group({
      title: titleControl,
      uom: uomControl,
      value: valueControl,
      formulae: formulaControl,
      remark: remarkControl,
    });

    if (type === 'baseline') this.baseline.push(control);
  }

  // On Remove Baseline point
  onRemoveField(type: 'baseline' | 'improvement' | 'benefit', index: number) {
    if (type === 'baseline') this.baseline.removeAt(index);
  }

  // Create a phase (a FormGroup with 'title' and 'values')
  createPhase(
    title: string = '',
    values: number[] = [],
    uom?: number,
  ): FormGroup {
    return this.fb.group({
      title: [title, [Validators.required]],
      uom: [uom, [Validators.required]],
      values: this.fb.array(
        values.map((value) =>
          this.fb.control(value, [
            Validators.required,
            Validators.min(0),
            Validators.max(100),
          ]),
        ),
      ),
    });
  }

  // Add a new phase
  addPhase(title: string = '', values: number[] = [], uom?: number): void {
    if (this.phases.length >= 1) {
      this.message.error('Cannot add more phases!');
      return;
    }
    if (values.length == 0) {
      const val: any[] = [];

      for (let i = 0; i < this.selectedPhase; i++) {
        val.push(undefined);
      }

      this.phases.push(this.createPhase(title, val, uom));
    } else {
      this.phases.push(this.createPhase(title, values, uom));
    }
  }

  // Remove a phase
  onRemovePhase(index: number) {
    this.phases.removeAt(index);
  }

  onChangePhase(phase: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7) {
    this.selectedPhase = phase;
    this.addSubComponentForm.get('phase')?.patchValue(phase);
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
      this.addPhase(phaseEntry.title, arr);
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

    const data: any = {
      value_driver_category_master_id:
        this.valueDriverDetails?.value_driver_category_master_id,
      name: formData.name,
      challenges_label: formData.challengeHeading,
      // challenges: formData.challengeDetails,
      challenges: formData.challengeDetails?.ops[0]?.insert,
      solution_benefit_label: formData.solutionHeading,
      // solution_benefit: formData.solutionDetails,
      solution_benefit: formData.solutionDetails?.ops[0]?.insert,
      product_id: formData.product,
      industry: formData.industry,
      geography: formData.geography,
      vdcmc_subcomponents: [],
    };

    const baselineSubComponents = formData?.baseline?.map(
      (baseline: any, index: number) => {
        return {
          section_heading: 'baseline',
          temporary_id: 'BL' + (index + 1),
          input_assumption: {
            name: baseline?.title?.label,
            uom: baseline?.uom,
            value: baseline?.value,
          },
          formulae: baseline?.formulae?.length > 0 ? baseline?.formulae : null,
          remarks: baseline?.remark?.length > 0 ? baseline?.remark : null,
        };
      },
    );
    data?.vdcmc_subcomponents?.push(...baselineSubComponents);
    data?.vdcmc_subcomponents?.push({
      section_heading: 'baseline',
      temporary_id: 'BLT',
      name: 'Total Baseline Value',
      uom: formData?.totalBaselineUom,
      formulae: formData?.totalBaselineFormula,
      remarks: formData?.totalBaselineRemark,
    });

    // console.log(formData?.improvementValue);
    data?.vdcmc_subcomponents?.push({
      section_heading: 'improvement',
      temporary_id: 'IM',
      name: formData?.improvementTitle,
      uom: 1,
      value: `${formData?.improvementValue}${formData?.improvementValue?.toString().endsWith('%') ? '' : '%'}`,
      // (formData?.improvementValue ?? 0) +
      // formData?.improvementValue?.toString().endsWith('%')
      //   ? ''
      //   : '%',
      remarks: formData?.improvementRemark,
    });

    data?.vdcmc_subcomponents?.push({
      section_heading: 'benefit',
      temporary_id: 'AB',
      name: 'Annual Benefit',
      uom: formData?.benefitUom,
      value: formData?.benefitValue,
      formulae: formData?.benefitFormulae,
      remarks: formData?.benefitRemark,
    });

    data?.vdcmc_subcomponents?.push({
      section_heading: 'phasing',
      temporary_id: 'PC',
      name: 'Phasing Configuration',
      phasing: this.selectedPhase > 0,
      phasing_details: {
        financial_horizon_value: this.selectedPhase,
        financial_horizon_unit: 'Years',
        phasing_config: formData?.phaseConfiguration?.map((value: any) =>
          value?.toString()?.endsWith('%') ? value : value + '%',
        ),
      },
    });

    data?.vdcmc_subcomponents?.push({
      section_heading: 'phasing',
      temporary_id: 'PAB',
      name: 'Annual Benefit',
      uom: formData?.benefitUom,
      phasing: this.selectedPhase > 0,
      phasing_details: {
        financial_horizon_value: this.selectedPhase,
        financial_horizon_unit: 'Years',
        // "phasing_config": ["100000", "400000", "6000000000", "80000", "1000000"]
        formulae: formData?.annualBenefits,
        // ?.map((value: any) =>
        //   value?.toString()?.endsWith('%') ? value : value + '%',
        // ),
      },
    });

    const phasingSubComponents = formData?.phases?.map(
      (phase: any, index: number) => {
        return {
          section_heading: 'phasing',
          temporary_id: 'PH' + (index + 1),
          name: phase?.title,
          uom: phase?.uom,
          phasing: this.selectedPhase > 0,
          phasing_details: {
            financial_horizon_value: this.selectedPhase,
            financial_horizon_unit: 'Years',
            formulae: phase?.values,
            // ?.map((value: any) =>
            //   value?.toString()?.endsWith('%') ? value : value + '%',
            // ),
          },
        };
      },
    );
    data?.vdcmc_subcomponents?.push(...phasingSubComponents);

    console.log('formData', data);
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
          this.message.error(err?.error?.message ?? 'Something went wrong.');
        },
      });
  }

  testBaselines: any[] = [
    { id: 1, value: '1', label: 'test 1' },
    { id: 2, value: '2', label: 'test 2' },
    { id: 3, value: '3', label: 'test 3' },
    { id: 4, value: '4', label: 'test 4' },
    { id: 5, value: '5', label: 'test 5' },
    { id: 6, value: '6', label: 'test 6' },
  ];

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

    return this.http.getApi(`input-assumption/search/`, data);
  }

  onSearch(value: string): void {
    this.searchChange$.next(value);
  }

  addItem(input: HTMLInputElement) {
    this.inputAssumptions.push({ value: input.value, label: input.value });
  }

  // Formula Auto Complete Configs
  variables = ['A1', 'B1', 'C2', 'D3', 'E5', 'F6']; // List of variables
  filteredVariables: string[] = [];
  formula: string = ''; // Current input value
  showSuggestions: boolean = false;

  onInput(event: Event): void {
    const input = (event.target as HTMLInputElement).value;
    this.formula = input;

    // Get the current token being typed
    const match = input.match(/[\w]+$/);
    const currentToken = match ? match[0] : '';

    // Show suggestions for the current token
    if (currentToken) {
      this.filteredVariables = this.variables.filter((v) =>
        v.toLowerCase().startsWith(currentToken.toLowerCase()),
      );
      this.showSuggestions = this.filteredVariables.length > 0;
    } else {
      this.showSuggestions = false;
    }
  }

  selectVariable(formControl: any, variable: string): void {
    let formula = formControl?.value;

    // Replace the current token with the selected variable
    const match = formula.match(/[\w]+$/);

    console.log('match', match);
    if (match?.index >= 0) {
      formula =
        formula.slice(0, match.index) +
        variable +
        formula?.slice(match.index + match[0].length);
    } else {
      formula += variable; // Add to the end if no specific token is matched
    }

    formControl?.patchValue(formula);
    this.showSuggestions = false;
  }
}
