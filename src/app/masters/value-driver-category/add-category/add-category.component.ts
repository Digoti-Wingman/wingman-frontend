import { Component, inject, OnInit } from '@angular/core';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import { RoutePaths } from '../../../shared/RoutePaths';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.scss',
})
export class AddCategoryComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  protected readonly globalRoutes = new RoutePaths();

  addCategoryForm!: FormGroup;

  ngOnInit() {
    // Store Form
    this.addCategoryForm = this.createForm();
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
    });
  }

  onSubmitForm() {}

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
