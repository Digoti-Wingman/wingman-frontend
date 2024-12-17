import { Component, inject, OnInit } from '@angular/core';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import { RoutePaths } from '../../../shared/RoutePaths';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { GlobalService } from '../../../shared/services/global.service';
import { HttpService } from '../../../shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { MastersApiPaths } from '../../shared/MastersAPIPaths';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.scss',
})
export class AddCategoryComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpService);
  private readonly message = inject(NzMessageService);
  protected readonly gs = inject(GlobalService);
  private readonly router = inject(Router);

  protected readonly globalRoutes = new RoutePaths();
  private readonly masterApiPaths = new MastersApiPaths();

  addCategoryForm!: FormGroup;
  categoryId!: number;

  ngOnInit() {
    // Store Form
    this.addCategoryForm = this.createForm();

    this.gs.breadcrumbs = [
      {
        title: 'Value Driver Category',
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`,
      },
      {
        title: 'Create New',
      },
    ];
    this.gs.g_options = [
      {
        type: 'button',
        title: 'Add Value Driver Component Sub',
        // isEditIcon: true,
        // routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/add-sub-category`,
        function: this.onClickAddComponent,
      },
    ];

    this.getLists();
  }

  // Create Form
  createForm(): FormGroup {
    return this.fb.group({
      // id: new FormControl<string | undefined>(
      //   { value: undefined, disabled: true },
      //   [Validators.required],
      // ),
      name: new FormControl<string | undefined>(undefined, [
        Validators.required,
      ]),
      // industry: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
      // product: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
      // geography: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
    });
  }

  getLists() {
    // this.gs.getIndustryList();
    // this.gs.getProductList();
    // this.gs.getGeographyList();
  }

  onClickAddComponent() {
    this.onSubmitForm(true);
  }

  onSubmitForm(route: boolean = false) {
    let data: any = {};

    const formData = this.addCategoryForm.value;

    data = {
      name: formData?.name,
      // product: [...formData?.product], // List of Product IDs (product_id)
      // industry: [...formData?.industry], // List of Industry IDs (industry_id)
      // geography: [...formData?.geography], // List of Geography IDs (geography_id)
    };

    this.http
      .postApi(`${this.masterApiPaths.valueDriverCategory}/`, data)
      .subscribe({
        next: (res: any) => {
          this.message.success('Value driver category successfully created.');

          if (route) {
            this.router.navigate([
              '/',
              this.globalRoutes.masters,
              valueDriverCategoryRoute,
            ]);
          } else {
            this.router.navigate([
              '/',
              this.globalRoutes.masters,
              valueDriverCategoryRoute,
            ]);
          }
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(err?.error?.message ?? 'Something went wrong!');
        },
      });
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
