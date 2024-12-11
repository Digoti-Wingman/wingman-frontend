import { Component, inject, OnInit } from '@angular/core';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import { RoutePaths } from '../../../shared/RoutePaths';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../../shared/services/global.service';

@Component({
  selector: 'app-edit-category',
  templateUrl: './edit-category.component.html',
  styleUrl: './edit-category.component.scss',
})
export class EditCategoryComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  protected readonly route = inject(ActivatedRoute);
  protected readonly router = inject(Router);
  protected readonly message = inject(NzMessageService);
  protected readonly gs = inject(GlobalService);
  protected readonly globalRoutes = new RoutePaths();

  editCategoryForm!: FormGroup;

  categoryName: string = 'Operational Efficiency';
  categoryId!: number;

  valueDrivers: any = [
    {
      id: 1,
      name: 'test 1',
      monetary_benefit: 1000,
      operational_benefit: 1500,
    },
    {
      id: 2,
      name: 'test 2',
      monetary_benefit: 1100,
      operational_benefit: 1600,
    },
    {
      id: 3,
      name: 'test 3',
      monetary_benefit: 1500,
      operational_benefit: 1900,
    },
    {
      id: 4,
      name: 'test 4',
      monetary_benefit: 1200,
      operational_benefit: 1800,
    },
  ];

  ngOnInit() {
    const id = this.route.snapshot.params['category-id'];
    if (isNaN(+id)) {
      this.router.navigate([
        '/',
        this.globalRoutes.masters,
        valueDriverCategoryRoute,
      ]);
      this.message.error('Invalid ID');
      return;
    }

    this.categoryId = +id;

    this.gs.breadcrumbs = [
      {
        title: 'Value Driver Category',
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`,
      },
      {
        title: 'Operation Efficiency',
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`,
      },
      {
        title: 'Edit',
        // routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
      },
    ];

    this.gs.g_options = [];

    this.editCategoryForm = this.createForm();
  }

  createForm(): FormGroup {
    return this.fb.group({
      name: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      status: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      product: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      industry: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      geography: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
    });
  }

  onSubmitForm() {}

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
