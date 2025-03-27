import { Component, inject, OnDestroy, OnInit } from '@angular/core';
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
import { HttpService } from '../../../shared/services/http.service';
import { MastersApiPaths } from '../../shared/MastersAPIPaths';
import { DeleteConfirmationComponent } from '../../../shared/components/delete-confirmation/delete-confirmation.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import {Title} from '@angular/platform-browser';

@Component({
  selector: 'app-edit-category',
  templateUrl: './edit-category.component.html',
  styleUrl: './edit-category.component.scss',
})
export class EditCategoryComponent implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpService);
  protected readonly route = inject(ActivatedRoute);
  protected readonly router = inject(Router);
  protected readonly message = inject(NzMessageService);
  protected readonly modal = inject(NzModalService);
  protected readonly gs = inject(GlobalService);
  protected readonly title = inject(Title);

  protected readonly globalRoutes = new RoutePaths();
  protected readonly masterApiPaths = new MastersApiPaths();

  editCategoryForm!: FormGroup;

  categoryName: string = '-';
  categoryId!: number;

  filterSearch: string = '';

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
        title: this.categoryName,
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/view/${this.categoryId}`,
      },
      {
        title: 'Edit',
        // routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
      },
    ];
    this.gs.gOptions = [];

    this.editCategoryForm = this.createForm();

    this.getLists();
    this.getValueDriverCategoryDetails();
    this.title.setTitle('Edit Value Driver Category: Wingman');
  }

  getLists() {
    // this.gs.getIndustryList();
    this.gs.getProductList();
    // this.gs.getGeographyList();
  }

  valueDriverDetails: any;
  displayData: any;
  getValueDriverCategoryDetails() {
    this.http
      .getApi(`${this.masterApiPaths.valueDriverCategory}/${this.categoryId}/`)
      .subscribe({
        next: (res: any) => {
          this.valueDriverDetails = res?.data;
          this.patchForm(res?.data);

          this.gs.breadcrumbs[1].title = res?.data?.name;

          this.valueDriverDetails?.components?.forEach((component: any) => {
            component.annual_benefit =
              component?.vdcmc_subcomponents?.filter(
                (subcomponent: any) => subcomponent?.temporary_id === 'PAB',
              )[0] ?? undefined;
            component.improvement =
              component?.vdcmc_subcomponents?.filter(
                (subcomponent: any) => subcomponent?.temporary_id === 'IM',
              )[0] ?? undefined;
          });

          this.onFilter();
        },
        error: (error: any) => {
          console.log(error);
        },
      });
  }

  onFilter() {
    const filteredData = JSON.parse(JSON.stringify(this.valueDriverDetails));

    if (this.filterSearch) {
      filteredData.components = filteredData.components.filter(
        (component: any) => {
          return (
            component?.name
              ?.toLowerCase()
              .includes(this.filterSearch.toLowerCase()) ||
            component?.description
              ?.toLowerCase()
              .includes(this.filterSearch.toLowerCase())
          );
        },
      );
    }

    this.displayData = filteredData;
  }

  onClickDeleteComponent(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Value Driver Category Component',
        onConfirm: () => this.onDelete(data),
        onCancel: () => modal.destroy(),
      },
      nzClosable: true,
      nzCentered: true,
      nzClassName: '',
      nzTitle: 'Confirmation',
      nzWidth: 450,
      nzMaskClosable: true,
    });
  }

  onDelete(component: any) {
    this.http
      .deleteApi(
        `${this.masterApiPaths.valueDriverCategoryComponent}/${component?.id}/delete/`,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully.');
          this.modal.closeAll();
          this.getValueDriverCategoryDetails();
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong.');
        },
      });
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
      // industry: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
      // geography: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
    });
  }

  patchForm(data: any) {
    this.editCategoryForm.patchValue({
      name: data?.name,
      status: !data?.is_deleted,
      product: data?.category_product_id,
      // industry: data?.industry_details?.map(
      //   (industry: any) => industry?.industry_id,
      // ),
      // geography: data?.geography_details?.map(
      //   (geography: any) => geography?.geography_id,
      // ),
    });
  }

  onSubmitForm(route: boolean = false) {
    let data: any = {};

    const formData = this.editCategoryForm.value;

    data = {
      name: formData?.name,
      is_deleted: !formData?.status,
      product_id: formData?.product, // List of Product IDs (product_id)
      // industry: [...formData?.industry], // List of Industry IDs (industry_id)
      // geography: [...formData?.geography], // List of Geography IDs (geography_id)
    };

    this.http
      .putApi(
        `${this.masterApiPaths.valueDriverCategory}/${this.categoryId}/update/`,
        data,
      )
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

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
