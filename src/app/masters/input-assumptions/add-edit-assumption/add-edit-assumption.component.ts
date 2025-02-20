import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GlobalFunctions } from '../../../shared/GlobalFunctions';
import { GlobalService } from '../../../shared/services/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import { RoutePaths } from '../../../shared/RoutePaths';
import { HttpService } from '../../../shared/services/http.service';
import { MastersApiPaths } from '../../shared/MastersAPIPaths';
import { NzMessageService } from 'ng-zorro-antd/message';
import {positiveNumberPattern} from '../../../shared/global.variables';

@Component({
  selector: 'app-add-edit-assumption',
  templateUrl: './add-edit-assumption.component.html',
  styleUrl: './add-edit-assumption.component.scss',
})
export class AddEditAssumptionComponent implements OnInit, OnDestroy {
  readonly fb = inject(FormBuilder);
  readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);
  readonly message = inject(NzMessageService);

  readonly http = inject(HttpService);
  readonly gs = inject(GlobalService);

  inputForm!: FormGroup;
  selectedIndustry: string | null = null;
  showAddIndustryInput: boolean = false;
  showAddGeographyInput: boolean = false;
  newIndustry: string = '';
  newGeography: string = '';

  readonly globalRoutes = new RoutePaths();
  readonly mastersApiPaths = new MastersApiPaths();

  products = ['CRM', 'HRMS', 'APP'];
  industries = [
    'Manufacturing',
    'Telecommunication',
    'Banking & Investment',
    `Healthcare`,
  ];
  geographies = ['USA', 'Europe', 'Asia'];

  isEdit = false;
  editId!: number;

  ngOnInit(): void {
    this.inputForm = this.createForm();
    this.getLists();

    this.gs.breadcrumbs = [
      {
        title: 'Input Assumptions',
        routerLink: `/${this.globalRoutes.masters}/${this.globalRoutes.input_assumptions}`,
      },
    ];
    this.gs.gOptions = [];

    this.route.params.subscribe((params) => {
      if (params['id']) {
        if (isNaN(params['id'])) {
          this.router.navigate([
            '/',
            this.globalRoutes.masters,
            this.globalRoutes.input_assumptions,
          ]);
          return;
        }

        this.gs.breadcrumbs.push(
          {
            title: '',
            routerLink: `/${this.globalRoutes.masters}/${this.globalRoutes.input_assumptions}`,
          },
          {
            title: 'Edit',
          },
        );

        this.isEdit = true;
        this.editId = +params['id'];
        // Fetch the data for the given ID and populate the

        this.getInputAssumption(this.editId);
      } else {
        this.isEdit = false;

        this.gs.breadcrumbs.push({
          title: 'Create',
        });
      }
    });
  }

  getLists() {
    this.gs.getProductList();
    this.gs.getIndustryList();
    this.gs.getGeographyList();
    this.gs.getUnits();
  }

  createForm(): FormGroup {
    return this.fb.group({
      name: [undefined, Validators.required],
      uom: [undefined, Validators.required],
      value: [undefined, [Validators.required, Validators.pattern(positiveNumberPattern)]],
      product: [undefined, Validators.required],
      industry: [undefined, Validators.required],
      geography: [undefined, Validators.required],
    });
  }

  patchForm(data: any): void {
    this.inputForm.patchValue({
      name: data?.name,
      uom: data?.uom?.id,
      value: data?.value,
      product: data?.product_details?.map((product: any) => product.product_id),
      industry: data?.industry_details?.map(
        (industry: any) => industry.industry_id,
      ),
      geography: data?.geography_details?.map(
        (geography: any) => geography.geography_id,
      ),
    });
  }

  getInputAssumption(id: number): void {
    // Fetch the data for the given ID and populate the form
    this.http
      .getApi(`${this.mastersApiPaths.get_input_assumptions}${id}`)
      .subscribe({
        next: (response: any) => {
          this.gs.breadcrumbs[1].title = response?.name;
          this.patchForm(response);
        },
        error: (error: any) => {
          console.error('Error fetching data', error);
        },
      });
  }

  removeIndustry(index: number) {
    const industry = this.inputForm.get('industry')?.value;
    industry.splice(index, 1);

    this.inputForm.patchValue({
      industry,
    });
  }

  onSubmit(): void {
    if (this.inputForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.inputForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    const formValue = this.inputForm.value;
    const data = {
      name: formValue.name,
      uom: formValue.uom,
      value: formValue.value,
      product: formValue.product,
      industry: formValue.industry,
      geography: formValue.geography,
    };

    if (this.isEdit) {
      this.http
        .putApi(
          `${this.mastersApiPaths.get_input_assumptions}${this.editId}/update/`,
          data,
        )
        .subscribe({
          next: (response: any) => {
            this.message.success('Updated successfully');
            this.router.navigate([
              '/',
              this.globalRoutes.masters,
              this.globalRoutes.input_assumptions,
            ]);
          },
          error: (error: any) => {
            console.error('Error updating data', error);
            this.message.error(error?.error?.message ?? 'Error updating data');
          },
        });
    } else {
      this.http
        .postApi(`${this.mastersApiPaths.get_input_assumptions}`, data)
        .subscribe({
          next: (response: any) => {
            this.message.success('Created successfully');
            this.router.navigate([
              '/',
              this.globalRoutes.masters,
              this.globalRoutes.input_assumptions,
            ]);
          },
          error: (error: any) => {
            console.error('Error updating data', error);
            this.message.error(error?.error?.message ?? 'Error updating data');
          },
        });
    }
  }

  onIndustryInputChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.newIndustry = input.value; // Update the newIndustry variable
  }

  postAddIndustry(): void {
    if (this.newIndustry.trim().length === 0) {
      this.message.error('Please provide a name');
      this.newIndustry = '';
      return;
    }

    this.http
      .postApi(`${this.mastersApiPaths.get_industry}`, {
        name: this.newIndustry.trim(),
        is_deleted: false,
      })
      .subscribe({
        next: (response: any) => {
          this.gs.getIndustryList();
        },
        error: (error: any) => {
          console.error('Error adding industry', error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      }); // Add the new industry to the database
  }

  onGeographyInputChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.newGeography = input.value; // Update the newGeography variable
  }

  postAddGeography() {
    if (this.newGeography.trim().length === 0) {
      this.message.error('Please provide a name');
      this.newGeography = '';
      return;
    }

    this.http
      .postApi(`${this.mastersApiPaths.get_focus_geography}`, {
        name: this.newGeography.trim(),
        is_deleted: false,
      })
      .subscribe({
        next: (response: any) => {
          this.gs.getGeographyList();
          this.newGeography = '';
          this.showAddGeographyInput = false;
        },
        error: (error: any) => {
          console.error(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      }); // Add the new geography to the database
  }

  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }
}
