import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { GlobalService } from '../../shared/services/global.service';
import { ClientRoutePaths } from '../shared/ClientRoutePaths';
import { RoutePaths } from '../../shared/RoutePaths';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from '../../shared/services/http.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { valueDriverCategoryRoute } from '../../masters/shared/MastersRoutePaths';

@Component({
  selector: 'app-add-edit-client',
  templateUrl: './add-edit-client.component.html',
  styleUrl: './add-edit-client.component.scss',
})
export class AddEditClientComponent implements OnInit, OnDestroy {
  route = inject(ActivatedRoute);
  router = inject(Router);
  fb = inject(FormBuilder);
  message = inject(NzMessageService);
  gs = inject(GlobalService);
  http = inject(HttpService);

  route_path = new ClientRoutePaths();
  g_route_path = new RoutePaths();

  isEdit: boolean = false;
  editId!: number;

  tabIndex = 0;
  usersList: any[] = [
    {
      user_name: 'User 1',
      user_role: 'Admin',
      email: 'user1@example.com',
      contact_no: '8999889999',
      is_deleted: false,
    },
  ];

  isAddEditUserModalVisible: boolean = false;
  generalInformationForm!: FormGroup;

  addEditUserForm!: FormGroup;

  ngOnInit() {
    this.createForms();
    this.gs.getIndustryList();
    this.gs.getProductList();

    this.gs.breadcrumbs = [
      {
        title: 'Clients',
        routerLink: this.g_route_path.clients,
      },
    ];
    this.gs.g_options = [];

    if (this.router.url?.includes(this.route_path.edit_client)) {
      this.gs.breadcrumbs.push(
        {
          title: 'CMP-001',
        },
        {
          title: 'Edit',
        },
      );

      this.route.params.subscribe((route: any) => {
        const id = +route['id'];

        if (isNaN(id)) {
          this.router.navigateByUrl(`/${this.g_route_path.clients}`);
          this.message.error('Invalid id');
          return;
        }

        this.isEdit = true;
        this.editId = id;
      });
    } else {
      this.gs.breadcrumbs.push({
        title: 'Add New Client',
      });
    }

    this.route.queryParams.subscribe((params) => {
      const tabIndex = params['tab'] || 0; // Default to the first tab
      this.tabIndex = tabIndex !== -1 ? tabIndex : 0;
    });
  }

  getClientDetails() {
    this.http.getApi(``).subscribe({
      next: (res: any) => {},
      error: (err: any) => {
        console.log(err);
        this.message.error(err?.error?.message ?? 'Something went wrong.');
      },
    });
  }

  createForms() {
    this.createGeneralForm();
  }

  createGeneralForm(data?: any) {
    this.generalInformationForm = this.fb.group({
      name: [data?.name ?? undefined, [Validators.required]],
      contactNo: [data?.contact_no ?? undefined, [Validators.required]],
      email: [data?.email ?? undefined, [Validators.email]],
      website: [data?.website ?? undefined, []],
      companySize: [data?.company_size ?? undefined, []],
      address: [data?.address ?? undefined, []],
      state: [data?.state ?? undefined, []],
      city: [data?.city ?? undefined, []],
      pincode: [data?.pincode ?? undefined, []],
      industry: [data?.industry ?? undefined, [Validators.required]],
      product: [data?.product ?? undefined, [Validators.required]],
    });
  }

  onSubmitGeneralForm() {
    this.tabIndex += 1;
  }

  currentUser: any;
  isEditUser: boolean = false;
  onOpenAddEditUserModal(data?: any) {
    this.currentUser = data ? data : null;
    this.isEditUser = !!data;

    this.addEditUserForm = this.fb.group({
      name: [data?.user_name ?? undefined, [Validators.required]],
      role: [data?.user_role ?? undefined, [Validators.required]],
      mobileNo: [data?.contact_no ?? undefined, []],
      email: [data?.email ?? undefined, [Validators.required]],
    });

    this.isAddEditUserModalVisible = true;
  }

  onSubmitUserForm() {
    if (this.addEditUserForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditUserForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    this.onModalClose();
  }

  assumptionTabIndex: number = 0;
  assumptionData: any[] = [
    {
      id: 1,
      name: 'Assumption 1',
      value: 10000,
      unit: 'Hours',
    },
    {
      id: 2,
      name: 'Assumption 2',
      value: 20000,
      unit: 'Rs.',
    },
  ];
  assumptionChecked: boolean = false;
  assumptionIndeterminate: boolean = false;
  setOfCheckedId = new Set<number>();
  updateCheckedSet(id: number, checked: boolean): void {
    if (checked) {
      this.setOfCheckedId.add(id);
    } else {
      this.setOfCheckedId.delete(id);
    }
  }

  refreshCheckedStatus(): void {
    const listOfEnabledData = this.assumptionData.filter(
      ({ disabled }) => !disabled,
    );
    this.assumptionChecked = listOfEnabledData.every(({ id }) =>
      this.setOfCheckedId.has(id),
    );
    this.assumptionIndeterminate =
      listOfEnabledData.some(({ id }) => this.setOfCheckedId.has(id)) &&
      !this.assumptionChecked;
  }

  onItemChecked(id: number, checked: boolean): void {
    this.updateCheckedSet(id, checked);
    this.refreshCheckedStatus();
  }

  onAllAssumptionChecked(checked: boolean): void {
    this.assumptionData
      .filter(({ disabled }) => !disabled)
      .forEach(({ id }) => this.updateCheckedSet(id, checked));
    this.refreshCheckedStatus();
  }

  valueDriverTabIndex: number = 0;
  valueDrivers: any[] = [
    {
      id: 1,
      name: 'Cost Takeout',
      checked: true,
      components: [
        {
          id: 1,
          name: 'Components 1',
          is_deleted: false,
        },
        {
          id: 2,
          name: 'Components 2',
          is_deleted: false,
        },
        {
          id: 3,
          name: 'Components 3',
          is_deleted: false,
        },
      ],
    },
    {
      id: 2,
      name: 'Business Growth ',
      checked: true,
      components: [
        {
          id: 1,
          name: 'Components 4',
          is_deleted: true,
        },
        {
          id: 2,
          name: 'Components 5',
          is_deleted: false,
        },
        {
          id: 3,
          name: 'Components 6',
          is_deleted: false,
        },
      ],
    },
  ];

  documents: any[] = [
    {
      name: 'Doc 1',
      products: [1, 3, 4],
      collaborators: [1, 3, 4],
      created_at: new Date(),
    },
    {
      name: 'Doc 2',
      products: [1, 3, 4],
      collaborators: [1, 3, 4],
      created_at: new Date(),
    },
  ];
  documentSearch: string = '';
  getDocuments() {}

  onModalClose() {
    this.isAddEditUserModalVisible = false;
  }

  onTabChange(index: number) {
    console.log(index);
    const tabKey = index;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: tabKey },
      queryParamsHandling: 'merge', // Preserve other query params
    });
  }

  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
