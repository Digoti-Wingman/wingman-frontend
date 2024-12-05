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

@Component({
  selector: 'app-add-edit-category-sub-component',
  templateUrl: './add-edit-category-sub-component.component.html',
  styleUrl: './add-edit-category-sub-component.component.scss',
})
export class AddEditCategorySubComponentComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly gs = inject(GlobalService);
  private readonly message = inject(NzMessageService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly globalRoutes = new RoutePaths();

  categoryName: string = 'Operational Efficiency';
  categoryId!: number;

  isEdit: boolean = false;
  subCategoryId!: number;
  subCategoryName: string = 'Rationalize Existing Systems';

  addSubComponentForm!: FormGroup;
  heading1PointList: string[] = [];
  heading2PointList: string[] = [];

  selectedPhase: 0 | 1 | 2 | 3 = 3;

  baselineUomOptions: Array<{ label: string; value: string }> = [
    { value: 'usd', label: '$' },
    { value: 'inr', label: '₹' },
  ];

  improvementUomOptions: Array<{ label: string; value: string }> = [
    { value: '%', label: '%' },
    // { value: 'inr', label: '₹' },
  ];

  metrics: any = [
    {
      id: 'b',
      name: 'baseline',
      values: [],
    },
    {
      id: 'i',
      name: 'improvement',
      values: [],
    },
    {
      id: 'b',
      name: 'benefit',
      values: [],
    },
  ];

  constructor(@Inject(QUILL_CONFIG_TOKEN) config: QuillConfig) {}

  ngOnInit() {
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
      } else {
        this.gs.breadcrumbs.push({
          title: 'Add Value Driver Component',
        });
      }

      this.gs.g_options = [];
    });

    this.addSubComponentForm = this.createForm();

    this.onAddField('baseline');
    this.onAddField('improvement');
    this.onAddField('benefit');
  }

  createForm(): FormGroup {
    return this.fb.group({
      name: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      heading1: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      heading1Details: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      heading1Points: new FormControl<string[] | undefined>(undefined, [
        Validators.required,
      ]),
      heading2: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      heading2Details: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      heading2Points: new FormControl<string[] | undefined>(undefined, [
        Validators.required,
      ]),
      phase: new FormControl<0 | 1 | 2 | 3 | undefined>(3, [
        Validators.required,
      ]),
      phase1: new FormControl<number | undefined>(undefined, [
        Validators.required,
        Validators.min(0),
        Validators.max(100),
      ]),
      phase2: new FormControl<number | undefined>(undefined, [
        Validators.required,
        Validators.min(0),
        Validators.max(100),
      ]),
      phase3: new FormControl<number | undefined>(undefined, [
        Validators.required,
        Validators.min(0),
        Validators.max(100),
      ]),
      baseline: this.fb.array([]),
      improvement: this.fb.array([]),
      benefit: this.fb.array([]),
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

  onAddPoint(headingType: 1 | 2, point: string) {
    if (point.length <= 0) {
      this.message.error('Please enter text first.');
      return;
    }

    if (headingType == 1) this.heading1PointList.push(point);
    else this.heading2PointList.push(point);
  }

  onRemovePoint(headingType: 1 | 2, index: number) {
    if (index < 0) {
      this.message.error('Invalid index.');
      return;
    }

    if (headingType == 1) {
      if (index >= this.heading1PointList.length) {
        this.message.error('Invalid index.');
        return;
      }

      this.heading1PointList.splice(index, 1);
    } else {
      if (index >= this.heading2PointList.length) {
        this.message.error('Invalid index.');
        return;
      }

      this.heading2PointList.splice(index, 1);
    }
  }

  onChangePhase(phase: 1 | 2 | 3 | 0) {
    this.selectedPhase = phase;
  }

  onSubmitForm() {}
}
