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

@Component({
  selector: 'app-add-edit-category-sub-component',
  templateUrl: './add-edit-category-sub-component.component.html',
  styleUrl: './add-edit-category-sub-component.component.scss',
})
export class AddEditCategorySubComponentComponent implements OnInit {
  private readonly http = inject(HttpService);
  private readonly fb = inject(FormBuilder);
  private readonly gs = inject(GlobalService);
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

  selectedPhase: 0 | 1 | 2 | 3 | 4 | 5 = 3;
  selectedPhaseArray: any[] = [null, null, null];

  uomOptions: Array<{ label: string; value: string }> = [
    { value: '1', label: '$' },
    { value: '2', label: '₹' },
  ];

  constructor(@Inject(QUILL_CONFIG_TOKEN) config: QuillConfig) {}

  ngOnInit() {
    this.addSubComponentForm = this.createForm();
    this.route.params.subscribe((route) => {
      this.categoryId = +route['category-id'];

      this.isEdit = !!route['sub-category-id'];
      this.subCategoryId = +route['sub-category-id'];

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

        this.getCategoryComponentDetails();
      } else {
        this.gs.breadcrumbs.push({
          title: 'Add Value Driver Component',
        });
        this.onAddField('baseline');
        this.onAddField('improvement');
        this.onAddField('benefit');
      }

      this.gs.g_options = [];
    });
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

  patchForm(data: any) {
    this.addSubComponentForm.patchValue({
      name: data?.name,
      heading1: data?.challenges_label,
    });
  }

  createForm(): FormGroup {
    return this.fb.group({
      name: new FormControl<string | undefined>(undefined, [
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
      improvement: this.fb.array([]),
      benefit: this.fb.array([]),
      phase: new FormControl<0 | 1 | 2 | 3 | 4 | 5 | undefined>(3, [
        Validators.required,
      ]),
      phaseValues: this.fb.array([]),
    });
  }

  get baseline() {
    return this.addSubComponentForm.get('baseline') as FormArray;
  }

  get improvement() {
    return this.addSubComponentForm.get('improvement') as FormArray;
  }

  get benefit() {
    return this.addSubComponentForm.get('benefit') as FormArray;
  }

  get phaseValues() {
    return this.addSubComponentForm.get('phaseValues') as FormArray;
  }

  onAddField(
    type: 'baseline' | 'improvement' | 'benefit',
    data?: { title: string; uom: string; value: number },
  ) {
    let uom: string;
    if (type === 'baseline') uom = 'inr';
    else uom = '%';

    const control = this.fb.group({
      title: new FormControl<string | undefined>(data?.title ?? undefined, [
        Validators.required,
      ]),
      uom: new FormControl<string | undefined>(data?.uom ?? uom, [
        Validators.required,
      ]),
      value: new FormControl<number | undefined>(data?.value ?? undefined, [
        Validators.required,
      ]),
      formulae: new FormControl<number | undefined>(data?.value ?? undefined, [
        Validators.required,
      ]),
    });

    if (type === 'baseline') this.baseline.push(control);
    else if (type === 'improvement') this.improvement.push(control);
    else this.benefit.push(control);
  }

  onRemoveField(type: 'baseline' | 'improvement' | 'benefit', index: number) {
    if (type === 'baseline') this.baseline.removeAt(index);
    else if (type === 'improvement') this.improvement.removeAt(index);
    else this.benefit.removeAt(index);
  }

  onChangePhase(phase: 0 | 1 | 2 | 3 | 4 | 5) {
    this.selectedPhase = phase;
    this.selectedPhaseArray = [];
    this.phaseValues.clear();
    for (let i = 0; i < phase; i++) {
      this.selectedPhaseArray.push(i);
      this.phaseValues.push(new FormControl(undefined, [Validators.required]));
    }
  }

  onSubmitForm() {
    const formData = this.addSubComponentForm.value;

    console.log(formData);
  }
}
