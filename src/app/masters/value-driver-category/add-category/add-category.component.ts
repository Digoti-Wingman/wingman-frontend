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

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.scss',
})
export class AddCategoryComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly gs = inject(GlobalService);
  protected readonly globalRoutes = new RoutePaths();

  addCategoryForm!: FormGroup;
  categoryId!: number;

  industries: any = [
    { name: 'test 1', id: 1 },
    { name: 'test 2', id: 2 },
    { name: 'test 3', id: 3 },
    { name: 'test 4', id: 4 },
  ];

  products: any = [
    { name: 'test 1', id: 1 },
    { name: 'test 2', id: 2 },
    { name: 'test 3', id: 3 },
    { name: 'test 4', id: 4 },
  ];

  geographies: any = [
    { name: 'test 1', id: 1 },
    { name: 'test 2', id: 2 },
    { name: 'test 3', id: 3 },
    { name: 'test 4', id: 4 },
  ];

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

    this.categoryId = 2;
    this.gs.g_options = [
      {
        type: 'button',
        title: 'Add Value Driver Component Sub',
        // isEditIcon: true,
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/add-sub-category`,
      },
    ];
  }

  // Create Form
  createForm(): FormGroup {
    return this.fb.group({
      id: new FormControl<string | undefined>(
        { value: undefined, disabled: true },
        [Validators.required],
      ),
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
    });
  }

  onSubmitForm() {}

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
