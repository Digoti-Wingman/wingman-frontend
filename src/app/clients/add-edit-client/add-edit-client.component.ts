import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { GlobalService } from '../../shared/services/global.service';
import { ClientRoutePaths } from '../shared/ClientRoutePaths';
import { RoutePaths } from '../../shared/RoutePaths';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from '../../shared/services/http.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { valueDriverCategoryRoute } from '../../masters/shared/MastersRoutePaths';
import {
  client,
  clientApiPaths,
  clientInputAssumptions,
  clients,
  clientUser,
  clientValueDrivers,
  saveClientValueDriverComponent,
  userDetailsList,
} from '../shared/ClientApiPaths';
import { phonePattern, positiveNumberPattern, websitePattern} from '../../shared/global.variables';
import { DeleteConfirmationComponent } from '../../shared/components/delete-confirmation/delete-confirmation.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import {documentsApiPaths} from '../../documents/shared/DocumentsApiPaths';
import {Title} from '@angular/platform-browser';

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
  modal = inject(NzModalService);
  gs = inject(GlobalService);
  http = inject(HttpService);
  title = inject(Title);

  clientRoutes = new ClientRoutePaths();
  globalRoutes = new RoutePaths();

  isEdit: boolean = false;
  isView: boolean = false;
  editViewId!: number;

  isClientAdmin: boolean = false;
  clientAdminId!: number;

  tabIndex = 0;

  countryList = [
    'United States',
    'India',
    'Eurozone',
    'United Kingdom',
    'Kuwait',
    'United Arab Emirates',
    'Japan',
    'Canada',
    'Switzerland',
    'Australia',
    'Singapore',
  ];

  isAddEditUserModalVisible: boolean = false;
  generalInformationForm!: FormGroup;

  addEditUserForm!: FormGroup;

  ngOnInit() {
    this.createForms();
    this.gs.getIndustryList();
    this.gs.getProductList();
    this.gs.getGeographyList();

    this.gs.breadcrumbs = [
      {
        title: 'Clients',
        routerLink: this.globalRoutes.clients,
      },
    ];
    this.gs.gOptions = [];

    if (
      this.router.url?.includes(this.clientRoutes.editClient) ||
      this.router.url?.includes(this.clientRoutes.viewClient)
    ) {
      this.gs.breadcrumbs.push({
        title: '-',
      });

      this.route.params.subscribe((route: any) => {
        const id = +route['id'];

        if (isNaN(id)) {
          this.router.navigateByUrl(`/${this.globalRoutes.clients}`);
          this.message.error('Invalid Operation');
          return;
        }

        if (this.router.url?.includes(this.clientRoutes.editClient)) {
          this.isEdit = true;

          this.gs.breadcrumbs.push({
            title: 'Edit',
          });
        } else {
          this.isView = true;

          this.gs.breadcrumbs.push({
            title: 'View',
          });
          this.disableForms();
        }

        this.editViewId = id;

        this.getClientDetails();
        this.getClientUsers();
        this.getClientInputAssumptions();
        this.getClientValueDrivers();
        this.getClientDisclaimer();
      });

      this.title.setTitle('Edit Client: Wingman');
    } else {
      this.gs.breadcrumbs.push({
        title: 'Add New Client',
      });

      this.title.setTitle('Add New Client: Wingman');
    }

    this.route.queryParams.subscribe((params) => {
      const tabIndex = params['tab'] || 0; // Default to the first tab
      this.tabIndex = tabIndex !== -1 ? tabIndex : 0;
    });
  }

  createForms() {
    this.createGeneralForm();
  }

  disableForms() {
    this.generalInformationForm.disable();
  }

  createGeneralForm(data?: any) {
    this.generalInformationForm = this.fb.group({
      name: [undefined, [Validators.required]],
      contactNo: [
        undefined,
        [Validators.required, Validators.pattern(phonePattern)],
      ],
      email: [undefined, [Validators.email, Validators.required]],
      website: [undefined, [Validators.pattern(websitePattern)]],
      companySize: [undefined, []],
      address: [undefined, []],
      country: [undefined, []],
      product: [undefined, [Validators.required]],
      maxUsers: [undefined, [Validators.required, Validators.pattern(positiveNumberPattern)]],
    });
  }

  getClientDetails() {
    this.http.getApi(`${clients}/${this.editViewId}`).subscribe({
      next: (res: any) => {
        this.generalInformationForm.patchValue({
          name: res?.company_name,
          contactNo: res?.contact_no,
          email: res?.email_id,
          website: res?.website_link,
          companySize: res?.company_size,
          address: res?.address,
          country: res?.country,
          product: res?.product?.map((product: any) => product.id),
          maxUsers: res?.max_number_of_users,
        });

        this.gs.breadcrumbs[1].title = res?.company_name;
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(err?.error?.message ?? 'Something went wrong.');
      },
    });
  }

  onSubmitGeneralForm() {
    if(this.isView) {
      this.tabIndex += 1;
      return;
    }

    if (this.generalInformationForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.generalInformationForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    const formValue = this.generalInformationForm.value;
    const data = {
      company_name: formValue.name,
      contact_no: formValue.contactNo,
      email_id: formValue.email,
      website_link: formValue.website,
      company_size: formValue.companySize,
      address: formValue.address,
      country: formValue.country,
      product: formValue.product,
      max_number_of_users: formValue.maxUsers,
    };

    if (this.isEdit) {
      this.http
        .putApi(`${clients}/${this.editViewId}/update/`, data)
        .subscribe({
          next: (res: any) => {
            this.message.success('Saved successfully');
            this.tabIndex += 1;
          },
          error: (err: any) => {
            console.log(err);
            this.message.error(err?.error?.message ?? 'Something went wrong.');
          },
        });
    } else {
      this.http.postApi(`${clients}/`, data).subscribe({
        next: (res: any) => {
          this.message.success('Client created successfully');
          this.router.navigate(
            [
              '/',
              this.globalRoutes.clients,
              this.clientRoutes.editClient,
              res?.id,
            ],
            { queryParams: { tab: 0 } },
          );
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(err?.error?.message ?? 'Something went wrong.');
        },
      });
    }
  }

  usersList: any[] = [];
  displayUserList: any[] = [];
  filterUserSearch: string = '';
  filterUserStatus: any;
  getClientUsers() {
    this.http
      .getApi(
        `${client}/${this.isClientAdmin ? this.clientAdminId : this.editViewId}/${userDetailsList}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.usersList = res;
          this.onFilterUser();
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(err?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onFilterUser() {
    let filteredUsers = this.usersList;

    filteredUsers = filteredUsers.filter((user: any) => {
      return user?.client_username
        ?.toLowerCase()
        ?.includes(this.filterUserSearch?.toLowerCase());
    });

    if (this.filterUserStatus) {
      filteredUsers = filteredUsers.filter(
        (user: any) =>
          user?.is_deleted === (this.filterUserStatus === 'inactive'),
      );
    }

    this.displayUserList = filteredUsers;
  }

  currentUser: any;
  isEditUser: boolean = false;
  onOpenAddEditUserModal(data?: any) {
    this.currentUser = data ? data : null;
    this.isEditUser = !!data;

    this.addEditUserForm = this.fb.group({
      name: [data?.client_username ?? undefined, [Validators.required]],
      role: [data?.client_user_role ?? undefined, [Validators.required]],
      mobileNo: [
        data?.client_mobile_no ?? undefined,
        [Validators.pattern(phonePattern)],
      ],
      email: [
        data?.client_email_id ?? undefined,
        [Validators.required, Validators.email],
      ],
    });

    this.isAddEditUserModalVisible = true;
  }

  onUserStatusChange(user: any, status: boolean) {
    this.http
      .postApi(
        `${clientUser}/${user?.id}/${status ? 'active' : 'inactive'}/`,
        {},
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Status updated');
          this.getClientUsers();
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onSubmitUserForm() {
    if (this.addEditUserForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditUserForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    const formValue = this.addEditUserForm.value;
    const data: any = {
      client: this.editViewId,
      client_username: formValue.name,
      client_user_role: formValue.role,
      client_mobile_no: formValue.mobileNo,
      client_email_id: formValue.email,
      is_deleted: false,
    };

    if (this.isEditUser) {
      this.http
        .putApi(`${clientUser}/${this.currentUser?.id}/update/`, data)
        .subscribe({
          next: (res: any) => {
            this.message.success('User updated successfully');
            this.getClientUsers();
            this.onModalClose();
          },
          error: (error: any) => {
            console.log(error);
            this.message.error(error?.error?.message ?? 'Something went wrong');
          },
        });
    } else {
      this.http.postApi(`${clientUser}/`, data).subscribe({
        next: (res: any) => {
          this.message.success('User created successfully');
          this.getClientUsers();
          this.onModalClose();
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
    }
    // this.onModalClose();
  }

  onClickDeleteUser(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'User',
        onConfirm: () => this.onDeleteUser(data),
        onCancel: () => modal.destroy(),
      },
      nzClosable: true,
      nzCentered: true,
      nzClassName: '',
      nzTitle: 'Confirmation',
      nzWidth: 450,
      nzMaskClosable: true,
    });
    const a = {
      product: 1,
      input_assumption: [],
    };
  }

  onDeleteUser(data: any) {
    this.http.deleteApi(`${clientUser}/${data.id}/delete/`).subscribe({
      next: (res: any) => {
        this.message.success('Deleted successfully');
        this.getClientUsers();
        this.modal.closeAll();
      },
      error: (error: any) => {
        this.message.error(error?.error?.message ?? 'Something went wrong');
      },
    });
  }

  onExportUserDetails() {
    this.http
      .getApi(`${clientApiPaths.client}/${this.editViewId}/${clientApiPaths.userDetailsExport}/`, {}, 'blob')
      .subscribe({
        next: (res: any) => {
          const url = window.URL.createObjectURL(res);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${this.gs.breadcrumbs[1].title} Users.xlsx`;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          document.body.removeChild(a);
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onSaveUserTab() {
    if (!this.isView) {
      this.message.success('Saved successfully');
    }

    this.router.navigate([], {
      queryParams: { tab: +this.route.snapshot.queryParams['tab'] + 1 },
    });
  }

  assumptionTabIndex: number = 0;
  assumptionData: any[] = [];
  displayAssumptionData: any[] = [];
  viewAssumptionData: any[] = [];
  setOfCheckedId: Array<Set<number>> = [];
  filterAssumptionSearch: string = '';
  filterAssumptionIndustry: any[] = [];
  filterAssumptionGeography: any[] = [];
  getClientInputAssumptions() {
    this.http
      .getApi(`${clientInputAssumptions}/${this.editViewId}/`)
      .subscribe({
        next: (res: any) => {
          this.assumptionData = res;
          this.viewAssumptionData = res;
          this.formatAssumptions();
          this.filterAssumptions();
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong.');
        },
      });
  }

  formatAssumptions() {
    this.assumptionData?.forEach((data: any, index: number) => {
      data.checked = false;
      data.indeterminate = false;
      this.setOfCheckedId.push(new Set<number>());

      data?.input_assumptions?.forEach((item: any) => {
        if (item?.input_assumption_id?.startsWith('CIA')) {
          item.checked = true;
          this.onItemChecked(index, item?.id, true);
        }

        item.industryNames = item?.industry?.map(
          (industry: any) => industry?.name,
        );
        item.geographyNames = item?.geography?.map(
          (geography: any) => geography?.name,
        );
      });
    });
  }

  updateCheckedSet(index: number, id: number, checked: boolean): void {
    if (checked) {
      this.setOfCheckedId[index]?.add(id);
    } else {
      this.setOfCheckedId[index]?.delete(id);
    }
  }

  refreshCheckedStatus(): void {
    this.assumptionData?.forEach((data: any, index: number) => {
      data.checked = data?.input_assumptions?.every((item: any) =>
        this.setOfCheckedId[index]?.has(item?.id),
      );
    });

    this.assumptionData?.forEach((data: any, index: number) => {
      data.indeterminate = data?.input_assumptions?.some(
        (item: any) =>
          this.setOfCheckedId[index]?.has(item?.id) && !data.checked,
      );
    });
  }

  onItemChecked(index: number, id: number, checked: boolean): void {
    this.updateCheckedSet(index, id, checked);
    this.refreshCheckedStatus();
  }

  onAllAssumptionChecked(index: number, checked: boolean): void {
    this.assumptionData[index]?.input_assumptions?.forEach((item: any) => {
      this.updateCheckedSet(index, item?.id, checked);
    });

    this.refreshCheckedStatus();
  }

  filterAssumptions() {
    const filterData = JSON.parse(JSON.stringify(this.assumptionData));

    for (let i = 0; i < filterData.length; i++) {
      const data = filterData[i];

      data.input_assumptions = data?.input_assumptions
        ?.filter((item: any) =>
          item?.name
            ?.toLowerCase()
            ?.includes(this.filterAssumptionSearch?.toLowerCase()),
        )
        ?.filter((item: any) => {
          if (this.filterAssumptionIndustry.length === 0) return true;
          const itemIndustry = item.industry?.map(
            (industry: any) => industry?.id,
          );
          return this.filterAssumptionIndustry?.every((industry: any) =>
            itemIndustry.includes(industry),
          );
        })
        ?.filter((item: any) => {
          if (this.filterAssumptionGeography.length === 0) return true;
          const itemGeography = item.geography?.map(
            (geography: any) => geography?.id,
          );
          return this.filterAssumptionGeography?.every((geography: any) =>
            itemGeography.includes(geography),
          );
        });
    }

    this.displayAssumptionData = filterData;
  }

  saveAssumptions() {
    if (this.isView) {
      this.router.navigate([], {
        queryParams: { tab: +this.route.snapshot.queryParams['tab'] + 1 },
      });

      return;
    }

    const ids: any[] = [];

    this.setOfCheckedId.forEach((data: Set<number>) => {
      for (let item of data.values()) {
        ids.push({ id: item });
      }
    });

    this.http
      .putApi(`${clientInputAssumptions}/${this.editViewId}/update/`, ids)
      .subscribe({
        next: (res: any) => {
          this.message.success('Saved successfully');

          this.router.navigate([], {
            queryParams: { tab: +this.route.snapshot.queryParams['tab'] + 1 },
          });
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(err?.error?.message ?? 'Something went wrong');
        },
      });
  }

  valueDriverTabIndex: number = 0;
  valueDrivers: any;
  displayValueDrivers: any;
  filterValueDriverSearch: string = '';
  filterValueDriverIndustry: any;
  filterValueDriverGeography: any;
  getClientValueDrivers() {
    this.http.getApi(`${clientValueDrivers}/${this.editViewId}/`).subscribe({
      next: (res: any) => {
        this.valueDrivers = res;

        this.onFilterValueDrivers();
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(err?.error?.message ?? 'Something went wrong');
      },
    });
  }

  onFilterValueDrivers() {
    let filteredData = JSON.parse(JSON.stringify(this.valueDrivers));

    filteredData = filteredData?.filter(
      (data: any) => data?.value_driver_categories?.length > 0,
    );

    filteredData?.forEach((data: any) => {
      data?.value_driver_categories?.forEach((item: any) => {
        item.components = item?.components
          ?.filter((component: any) => {
            if (!this.filterValueDriverIndustry) return true;
            return component?.industry?.some(
              (industry: any) =>
                industry?.industry_id === this.filterValueDriverIndustry,
            );
          })
          ?.filter((component: any) => {
            if (!this.filterValueDriverGeography) return true;
            return component?.geography?.some(
              (geography: any) =>
                geography?.geography_id === this.filterValueDriverGeography,
            );
          });
        item.displayComponents = item.components;
      });

      data.value_driver_categories = data?.value_driver_categories?.filter(
        (item: any) => item.components?.length > 0,
      );
    });

    this.displayValueDrivers = filteredData;
  }

  searchValueDriver(productIndex: number, categoryIndex: number, text: string) {
    let category =
      this.displayValueDrivers[productIndex]?.value_driver_categories[
        categoryIndex
      ];

    let components = category?.components?.filter((component: any) =>
      component?.name?.toString()?.toLowerCase()?.includes(text?.toLowerCase()),
    );

    this.displayValueDrivers[productIndex].value_driver_categories[
      categoryIndex
    ].displayComponents = components;
  }

  checkSelection(
    productIndex: number,
    categoryId: number,
    componentIndex: number,
  ): boolean {
    if (!(this.filterValueDriverIndustry && this.filterValueDriverGeography)) {
      return false;
    }

    const component =
      this.displayValueDrivers[productIndex]?.value_driver_categories[
        categoryId
      ]?.components[componentIndex];

    if (!component?.data_in_client) {
      return false;
    }

    return (
      component?.data_in_client?.findIndex((combination: any) => {
        return (
          this.filterValueDriverIndustry === combination?.industry_id &&
          this.filterValueDriverGeography === combination?.geography_id
        );
      }) !== -1
    );
  }

  checkAllSelection(productIndex: number, categoryIndex: number): boolean {
    if (!(this.filterValueDriverIndustry && this.filterValueDriverGeography)) {
      return false;
    }

    const category =
      this.displayValueDrivers[productIndex]?.value_driver_categories[
        categoryIndex
      ];

    return category?.components?.every((component: any) => {
      if (!component?.data_in_client) {
        return false;
      }

      return (
        component?.data_in_client?.findIndex((combination: any) => {
          return (
            this.filterValueDriverIndustry === combination?.industry_id &&
            this.filterValueDriverGeography === combination?.geography_id
          );
        }) !== -1
      );
    });
  }

  postSaveValueDriverComponent(
    productIndex: number,
    categoryId: number,
    componentIndex: number,
    status: boolean,
  ) {
    if (!(this.filterValueDriverIndustry && this.filterValueDriverGeography)) {
      this.message.error('Please select industry and geography first');
      return;
    }

    const data: any = {};
    data.product_id =
      this.displayValueDrivers[productIndex]?.product?.product_id;
    data.industry_id = this.filterValueDriverIndustry;
    data.geography_id = this.filterValueDriverGeography;
    data.value_driver_category_master_id =
      this.displayValueDrivers[productIndex]?.value_driver_categories[
        categoryId
      ]?.value_driver_category_master_id;
    data.vdcmc_id = [
      this.displayValueDrivers[productIndex]?.value_driver_categories[
        categoryId
      ]?.components[componentIndex]?.vdcmc_id,
    ];
    data.is_selected = status;

    this.postSaveComponents(data);
  }

  postSaveAllComponents(
    productIndex: number,
    categoryId: number,
    status: boolean,
  ) {
    if (!(this.filterValueDriverIndustry && this.filterValueDriverGeography)) {
      this.message.error('Please select industry and geography first');
      return;
    }

    const data: any = {};

    data.product_id =
      this.displayValueDrivers[productIndex]?.product?.product_id;

    data.industry_id = this.filterValueDriverIndustry;
    data.geography_id = this.filterValueDriverGeography;

    data.value_driver_category_master_id =
      this.displayValueDrivers[productIndex]?.value_driver_categories[
        categoryId
      ]?.value_driver_category_master_id;

    data.vdcmc_id = this.displayValueDrivers[
      productIndex
    ]?.value_driver_categories[categoryId]?.components?.map(
      (component: any) => component?.vdcmc_id,
    );

    data.is_selected = status;

    this.postSaveComponents(data);
  }

  postSaveComponents(data: any) {
    this.http
      .postApi(`${saveClientValueDriverComponent}/${this.editViewId}/`, data)
      .subscribe({
        next: (res: any) => {
          this.message.success('Saved successfully');
          this.getClientValueDrivers();
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(err?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onViewClientComponent(
    productIndex: number,
    categoryIndex: number,
    componentIndex: number,
  ) {
    const component =
      this.displayValueDrivers[productIndex]?.value_driver_categories[
        categoryIndex
      ]?.components[componentIndex];

    const clientComponent = component?.data_in_client?.find(
      (combination: any) => {
        return (
          combination?.industry_id === this.filterValueDriverIndustry &&
          combination?.geography_id === this.filterValueDriverGeography
        );
      },
    );

    this.router.navigate([
      '/',
      this.globalRoutes.clients,
      this.clientRoutes.viewClient,
      this.editViewId,
      this.clientRoutes.viewComponent,
      clientComponent?.id,
    ]);
  }

  onModalClose() {
    this.isAddEditUserModalVisible = false;
    this.currentAssumption = undefined;
    this.isEditAssumptionModal = false;
    this.addEditAssumptionForm.reset();
    this.assumptionName = undefined;
  }

  onTabChange(index: number) {
    // console.log(index);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: index },
      queryParamsHandling: 'merge', // Preserve other query params
    });
  }

  isEditDisclaimer: boolean = false;
  disclaimerForm: FormGroup = this.fb.group({
    disclaimer: [undefined, []]
  });
  getClientDisclaimer() {
    this.http.getApi(`${clientApiPaths.clientDisclaimer}/${this.editViewId}/`).subscribe({
      next: (res: any) => {
        this.disclaimerForm.patchValue({
          disclaimer: res?.data?.[0]?.content_description
        });

        this.isEditDisclaimer = true;
      }, error: (error: any) => {
        console.log(error);
        this.isEditDisclaimer = false;
      }
    });
  }


  onSaveDisclaimer () {
    const payload: any = {
      content_description: this.disclaimerForm.get('disclaimer')?.value
    };

    let apiUrl = ``;
    if(this.isEditDisclaimer) {
      apiUrl = `${clientApiPaths.clientDisclaimer}/update/${this.editViewId}/`;

      this.http.putApi(apiUrl, payload).subscribe({
        next: (res: any) => {
          this.message.success('Saved successfully');
          this.router.navigate([`${this.globalRoutes.clients}`]);
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
    } else {
      apiUrl = `${clientApiPaths.clientDisclaimer}/create/`;
      payload.client = this.editViewId;

      this.http.postApi(apiUrl, payload).subscribe({
        next: (res: any) => {
          this.message.success('Saved successfully');
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
    }

  }

  currentAssumption: any;
  addEditAssumptionForm = this.fb.group({
    value: [
      undefined,
      [
        Validators.required,
        Validators.pattern(positiveNumberPattern),
        Validators.min(0),
      ],
    ],
    uom: [undefined, []],
  });
  isEditAssumptionModal: boolean = false;
  assumptionName: string | undefined = '';
  isSavingAssumption = false;
  onOpenEditAssumptionModal(data: any) {
    this.currentAssumption = data;
    this.addEditAssumptionForm.patchValue({
      value: data?.value,
      uom: data?.uom?.id,
    });

    this.assumptionName = data?.name;
    this.isEditAssumptionModal = true;
  }

  onSaveAssumption() {
    if (this.addEditAssumptionForm.invalid) {
      this.message.error('Marked fields are mandatory');
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditAssumptionForm);
      return;
    }

    this.isSavingAssumption = true;

    const formValue = this.addEditAssumptionForm.value;

    const data = {
      uom: formValue?.uom,
      value: formValue?.value,
    };

    this.http
      .putApi(
        `${clientApiPaths.clientInputAssumptionsUpdate}/update/${this.currentAssumption?.id}/`,
        data,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Value updated');
          this.getClientInputAssumptions();
          this.onModalClose();
          this.isSavingAssumption = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isSavingAssumption = false;
        },
      });
    this.isSavingAssumption = false;
  }

  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
