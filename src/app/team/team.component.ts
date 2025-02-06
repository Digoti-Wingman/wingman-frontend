import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import { MastersService } from '../masters/shared/services/masters.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../shared/services/global.service';
import { Subscription } from 'rxjs';
import { RoutePaths } from '../shared/RoutePaths';
import {teamsApiPaths} from './shared/teamsApiPaths';
import {HttpService} from '../shared/services/http.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {phonePattern} from '../shared/global.variables';
import {NzModalService} from 'ng-zorro-antd/modal';
import {DeleteConfirmationComponent} from '../shared/components/delete-confirmation/delete-confirmation.component';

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
    designation: [undefined, [Validators.required]],
    userType: [undefined, [Validators.required]],
    mobileNo: [undefined, [Validators.required, Validators.pattern(phonePattern)]],
    email: [undefined, [Validators.required, Validators.email]],
  });

  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: 'Internal Teams',
        routerLink: `/${this.globalRoutes.teams}`,
      },
    ];

    this.gs.gOptions = [
      {
        type: 'button',
        title: '+ Create ',
        // routerLink: '/masters/focus-geography/add',
        function: () => this.showModal(),
      },
    ];
    this.getTeamMembers();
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

  onFilter() {
    let filterMembers = this.teamMembers;

    if (this.filterStatus) {
      filterMembers = filterMembers.filter(
        (industry: any) =>
          industry.is_deleted === (this.filterStatus !== 'active'),
      );
    }

    if (this.filterSearch) {
      filterMembers = filterMembers.filter((industry: any) =>
        industry.name.toLowerCase().includes(this.filterSearch.toLowerCase()),
      );
    }

    this.totalCount = filterMembers.length;
    this.displayTeamMembers = filterMembers.slice(
      (this.pageIndex - 1) * this.pageSize,
      this.pageIndex * this.pageSize,
    );
  }

  editIndustry(data: any) {
    this.addEditMemberForm.patchValue({
      id: data?.id,
      username: data?.username,
      designation: data?.designation,
      userType: data?.user_type,
      mobileNo: data?.mobile_no,
      email: data?.email_id,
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
      userType: data?.user_type,
      mobileNo: data?.mobile_no,
      email: data?.email_id,
    });
    this.isViewModal = true;
    this.showModal();
  }

  onChangeStatus(data: any, status: boolean) {
    this.http
      .postApi(
        `${teamsApiPaths.internalTeams}/${data.id}/${status ? 'active' : 'inactive'}/`,
        {},
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Status updated successfully');
          this.getTeamMembers();
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
          console.log(error)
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
    this.addEditMemberForm.enable();
    this.isEditModal = false;
    this.isViewModal = false;
  }

  onSubmit() {
    if(this.isViewModal) {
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
      user_type: formValue?.userType,
      mobile_no: formValue?.mobileNo,
      email_id: formValue?.email,
    };

    if (this.isEditModal) {
      this.http
        .putApi(`${teamsApiPaths.internalTeams}/update/${formValue.id}/`, formData)
        .subscribe({
          next: (res: any) => {
            this.message.success('Edited successfully');
            this.getTeamMembers();
            this.onModalClose();
          },
          error: (error: any) => {
            this.message.error(error?.error?.message ?? 'Something went wrong');
            console.log(error)
          },
        });
    } else {
      this.http.postApi(`${teamsApiPaths.internalTeams}/create/`, formData).subscribe({
        next: (res: any) => {
          this.message.success('Invited successfully');
          this.getTeamMembers();
          this.onModalClose();
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
          console.log(error)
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
    this.http
      .deleteApi(`${teamsApiPaths.internalTeams}/delete/${data.id}/`)
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully');
          this.getTeamMembers();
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
