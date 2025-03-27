import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import {DeleteConfirmationComponent} from '../../shared/components/delete-confirmation/delete-confirmation.component';
import {NzMessageService} from 'ng-zorro-antd/message';
import {NzModalService} from 'ng-zorro-antd/modal';
import {HttpService} from '../../shared/services/http.service';
import {GlobalService} from '../../shared/services/global.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {clientAdminApiPaths} from '../shared/ClientAdminApiPaths';
import {RoutePaths} from '../../shared/RoutePaths';
import {clientApiPaths, clientUser} from '../../clients/shared/ClientApiPaths';
import {phonePattern} from '../../shared/global.variables';
import {Title} from '@angular/platform-browser';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements OnInit, OnDestroy {
  private readonly message = inject(NzMessageService);
  private readonly modal = inject(NzModalService);
  private readonly http = inject(HttpService);
  private readonly gs = inject(GlobalService);
  private readonly fb = inject(FormBuilder);
  private readonly title = inject(Title);

  globalRoutes = new RoutePaths();

  filterSearch: string = '';
  filterStatus: 'active' | 'inactive' | undefined;

  clientId!: number;

  users: any[] = [];
  displayUsers: any= [];
  pageIndex: number = 1;
  pageSize: number = 10;
  totalCount!: number;
  isLoading: boolean = false;

  addEditUserForm!: FormGroup;
  isAddEditUserModalVisible: boolean = false;
  isEditUser: boolean = false;
  currentUser: any;

  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: 'Users',
        routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.users}`,
      },
    ];

    this.gs.gOptions = [
      {
        type: 'link',
        title: 'Export',
        icon: 'download',
        function: () => this.onExportUserDetails(),
      },
      {
        type: 'button',
        title: 'Add User',
        function: () => { this.onOpenModal('add', null)}
      }
    ];

    this.title.setTitle('Users: Wingman');

    this.getUsersList();
  }

  getUsersList() {
    const clientId = this.gs.userDetails ? this.gs.userDetails.id : JSON.parse(<string>localStorage?.getItem('userDetails'))?.id;
    this.clientId = clientId;
    this.http
      .getApi(`${clientAdminApiPaths.client}/${clientId}/${clientAdminApiPaths.userLists}/`)
      .subscribe({
        next: (res: any) => {
          this.users = res;
          this.onFilter();
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onFilter(){
    let filterUsers = this.users;

    if (this.filterStatus) {
      filterUsers = filterUsers.filter(
        (user: any) =>
          user.is_deleted === (this.filterStatus !== 'active'),
      );
    }

    if (this.filterSearch) {
      filterUsers = filterUsers.filter((user: any) =>
        user?.client_username?.toLowerCase().includes(this.filterSearch.toLowerCase()),
      );
    }

    this.totalCount = filterUsers.length;
    this.displayUsers = filterUsers.slice(
      (this.pageIndex - 1) * this.pageSize,
      this.pageIndex * this.pageSize,
    );
  }

  onChangeStatus(data: any, status: boolean) {
    this.http
      .postApi(
        `${clientUser}/${data?.id}/${status ? 'active' : 'inactive'}/`,
        {},
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Status updated');
          this.getUsersList();
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onOpenModal(type: 'add' | 'edit', data: any) {
    this.currentUser = data ? data : null;
    this.isEditUser = type === 'edit';

    this.addEditUserForm = this.fb.group({
      name: [data?.client_username ?? undefined, [Validators.required]],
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

  onSubmitUserForm() {
    if (this.addEditUserForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditUserForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    const formValue = this.addEditUserForm.value;
    const data: any = {
      // client: this.clientId,
      client_username: formValue.name,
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
            this.getUsersList();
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
          this.getUsersList();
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

  onClickDelete(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'User',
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

  onDelete(data: any) {
    this.http
      .deleteApi(`${clientAdminApiPaths.userDetails}/${data.id}/delete/`)
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully');
          this.getUsersList();
          this.modal.closeAll();
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  onExportUserDetails() {
    this.http
      .getApi(`${clientApiPaths.client}/${this.clientId}/${clientApiPaths.userDetailsExport}/`, {}, 'blob')
      .subscribe({
        next: (res: any) => {
          const url = window.URL.createObjectURL(res);
          const a = document.createElement('a');
          a.href = url;
          a.download = `Wingman - Users.xlsx`;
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

  onModalClose() {
    this.modal.closeAll();
    this.currentUser = undefined;
    this.isAddEditUserModalVisible = false;
    this.isEditUser = false;
  }

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }
}
