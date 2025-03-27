import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MastersService } from '../masters/shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../shared/services/global.service';
import { Subscription } from 'rxjs';
import { RoutePaths } from '../shared/RoutePaths';
import { teamsApiPaths } from './shared/teamsApiPaths';
import { HttpService } from '../shared/services/http.service';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import { phonePattern } from '../shared/global.variables';
import { NzModalService } from 'ng-zorro-antd/modal';
import { DeleteConfirmationComponent } from '../shared/components/delete-confirmation/delete-confirmation.component';
import { ActivatedRoute, Router } from '@angular/router';
import {Title} from '@angular/platform-browser';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrl: './team.component.scss',
})
export class TeamComponent implements OnInit, OnDestroy {
  http = inject(HttpService);
  message = inject(NzMessageService);
  modal = inject(NzModalService);
  fb = inject(FormBuilder);
  route = inject(ActivatedRoute);
  router = inject(Router);
  title = inject(Title);

  gs = inject(GlobalService);

  globalRoutes = new RoutePaths();

  teamMembers: any;
  displayTeamMembers: any;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 10;
  isLoading = false;
  filterSearch: string = '';
  filterStatus: any;
  isVisible = false;

  isEditModal = false;
  isViewModal = false;
  addEditMemberForm: FormGroup = this.fb.group({
    id: [undefined],
    username: [undefined, [Validators.required]],
    designation: [undefined, []],
    isSuperUser: [false, [Validators.required]],
    // userType: [undefined, [Validators.required]],
    mobileNo: [
      undefined,
      [Validators.required, Validators.pattern(phonePattern)],
    ],
    email: [undefined, [Validators.required, Validators.email]],
  });

  isClientAdmin = false;

  ngOnInit() {
    if (this.router.url.includes(this.globalRoutes.client_admin)) {
      this.isClientAdmin = true;

      this.gs.breadcrumbs = [
        {
          title: 'Teams',
          routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.teams}`,
        },
      ];

      this.getClientTeamMembers();
    } else {
      this.gs.breadcrumbs = [
        {
          title: 'Internal Teams',
          routerLink: `/${this.globalRoutes.teams}`,
        },
      ];

      this.getTeamMembers();
    }

    this.gs.gOptions = [
      {
        type: 'button',
        title: '+ Invite ',
        // routerLink: '/masters/focus-geography/add',
        function: () => this.showModal(),
      },
    ];

    this.title.setTitle('Internal Teams: Wingman');
  }

  getTeamMembers() {
    this.http.getApi(`${teamsApiPaths.internalTeams}/`).subscribe({
      next: (res: any) => {
        this.teamMembers = res;
        this.onFilter();
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(
          err?.error?.message ??
            'Something went wrong while fetching team members',
        );
      },
    });
  }

  getClientTeamMembers() {
    const clientId =
      this.gs.userDetails?.client_id ??
      JSON.parse(<string>localStorage.getItem('userDetails'))?.client_id;
    this.http
      .getApi(`${teamsApiPaths.clientInternalTeams}/${clientId}`)
      .subscribe({
        next: (res: any) => {
          this.teamMembers = res;
          this.onFilter();
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(
            err?.error?.message ??
              'Something went wrong while fetching team members',
          );
        },
      });
  }

  onFilter() {
    let filterMembers = this.teamMembers;

    if (this.filterStatus) {
      filterMembers = filterMembers.filter(
        (teamMember: any) =>
          teamMember.is_deleted === (this.filterStatus !== 'active'),
      );
    }

    if (this.filterSearch) {
      filterMembers = filterMembers.filter((teamMember: any) =>
        teamMember.username.toLowerCase().includes(this.filterSearch.toLowerCase()),
      );
    }

    this.totalCount = filterMembers.length;
    this.displayTeamMembers = filterMembers.slice(
      (this.pageIndex - 1) * this.pageSize,
      this.pageIndex * this.pageSize,
    );
  }

  editTeamMember(data: any) {
    this.addEditMemberForm.patchValue({
      id: data?.id,
      username: data?.username,
      designation: data?.designation,
      mobileNo: data?.mobile_no,
      email: data?.email_id,
      isSuperUser: this.isClientAdmin ? data?.is_client_admin : data?.is_superuser_internal_team,
    });

    this.isEditModal = true;
    this.showModal();
  }

  onViewMember(data: any) {
    this.addEditMemberForm.disable();
    this.addEditMemberForm.patchValue({
      id: data?.id,
      username: data?.username,
      designation: data?.designation,
      // userType: data?.user_type,
      mobileNo: data?.mobile_no,
      email: data?.email_id,
    });

    if(!this.isClientAdmin) {
      this.addEditMemberForm.patchValue({
        isSuperUser: data?.is_superuser_internal_team ?? false
      });
    }

    this.isViewModal = true;
    this.showModal();
  }

  onChangeStatus(data: any, status: boolean) {
    let endpoint = '';
    if (this.isClientAdmin) {
      const clientId =
        this.gs.userDetails?.client_id ??
        JSON.parse(<string>localStorage.getItem('userDetails'))?.client_id;
      endpoint = `${teamsApiPaths.clientInternalTeams}/${clientId}/${data.id}/${status ? 'active' : 'inactive'}/`;
    } else {
      endpoint = `${teamsApiPaths.internalTeams}/${data.id}/${status ? 'active' : 'inactive'}/`;
    }
    this.http.postApi(endpoint, {}).subscribe({
      next: (res: any) => {
        this.message.success('Status updated successfully');
        this.isClientAdmin
          ? this.getClientTeamMembers()
          : this.getTeamMembers();
      },
      error: (error: any) => {
        this.message.error(error?.error?.message ?? 'Something went wrong');
        console.log(error);
      },
    });
  }

  // Show modal
  showModal(): void {
    this.isVisible = true;
  }

  onModalClose() {
    this.modal.closeAll();
    this.addEditMemberForm.reset();
    this.addEditMemberForm.patchValue({
      isSuperUser: false
    });
    this.addEditMemberForm.enable();
    this.isEditModal = false;
    this.isViewModal = false;
  }

  onSubmit() {
    if (this.isViewModal) {
      this.onModalClose();
      return;
    }

    if (this.addEditMemberForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditMemberForm);
      this.message.error('Marked fields are mandatory');
      return;
    }

    const formValue: any = this.addEditMemberForm.value;
    const formData: any = {
      username: formValue?.username,
      designation: formValue?.designation,
      mobile_no: formValue?.mobileNo,
      email_id: formValue?.email,
    };

    if (this.isEditModal) {
      let endpoint = '';
      if (this.isClientAdmin) {
        const clientId =
          this.gs.userDetails?.client_id ??
          JSON.parse(<string>localStorage.getItem('userDetails'))?.client_id;

        endpoint = `${teamsApiPaths.clientInternalTeams}/${clientId}/${formValue.id}/update/`;
        formData.client = clientId;
        formData.is_client_admin = formValue.isSuperUser;
      } else {
        endpoint = `${teamsApiPaths.internalTeams}/update/${formValue.id}/`;
        formData.is_superuser_internal_team = formValue.isSuperUser;
      }
      this.http.putApi(endpoint, formData).subscribe({
        next: (res: any) => {
          this.message.success('Edited successfully');

          this.isClientAdmin
            ? this.getClientTeamMembers()
            : this.getTeamMembers();

          this.onModalClose();
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
          console.log(error);
        },
      });
    } else {
      let endpoint = '';
      if (this.isClientAdmin) {
        const clientId =
          this.gs.userDetails?.client_id ??
          JSON.parse(<string>localStorage.getItem('userDetails'))?.client_id;
        endpoint = `${teamsApiPaths.clientInternalTeams}/${clientId}/create/`;
        formData.client = clientId;
      } else {
        endpoint = `${teamsApiPaths.internalTeams}/create/`;
        formData.is_superuser_internal_team = formValue.isSuperUser;
      }
      this.http.postApi(endpoint, formData).subscribe({
        next: (res: any) => {
          this.message.success('Invited successfully');
          this.isClientAdmin
            ? this.getClientTeamMembers()
            : this.getTeamMembers();
          this.onModalClose();
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
          console.log(error);
        },
      });
    }
  }

  onClickDelete(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Team Member',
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
    let endpoint = '';
    if (this.isClientAdmin) {
      const clientId =
        this.gs.userDetails?.client_id ??
        JSON.parse(<string>localStorage.getItem('userDetails'))?.client_id;
      endpoint = `${teamsApiPaths.clientInternalTeams}/${clientId}/${data.id}/delete/`;
    } else {
      endpoint = `${teamsApiPaths.internalTeams}/delete/${data.id}/`;
    }
    this.http.deleteApi(endpoint).subscribe({
      next: (res: any) => {
        this.message.success('Deleted successfully');
        this.isClientAdmin
          ? this.getClientTeamMembers()
          : this.getTeamMembers();
        this.modal.closeAll();
      },
      error: (error: any) => {
        this.message.error(error?.error?.message ?? 'Something went wrong');
      },
    });
  }

  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }
}
