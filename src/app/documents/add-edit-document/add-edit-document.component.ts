import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../shared/services/global.service';
import { HttpService } from '../../shared/services/http.service';
import { RoutePaths } from '../../shared/RoutePaths';
import { ActivatedRoute, Router } from '@angular/router';
import { documentRoutePaths } from '../shared/DocumentRoutePaths';
import { DocumentsService } from '../shared/services/documents.service';
import { clientAdminRoutePaths } from '../../client-admin/shared/ClientAdminRoutePaths';
import {Title} from '@angular/platform-browser';

@Component({
  selector: 'app-add-edit-document',
  templateUrl: './add-edit-document.component.html',
  styleUrl: './add-edit-document.component.scss',
})
export class AddEditDocumentComponent implements OnInit, OnDestroy {
  private readonly message = inject(NzMessageService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  protected readonly gs = inject(GlobalService);
  private readonly http = inject(HttpService);
  protected readonly documentService = inject(DocumentsService);

  protected readonly globalRoutes = new RoutePaths();

  isEdit: boolean = false;
  isView: boolean = false;
  editViewId!: number;

  isClientAdmin: boolean = false;
  clientAdminId!: number;

  tabIndex: number = 0;

  ngOnInit() {
    this.gs.gOptions = [];

    this.route.params.subscribe((route) => {
      if (
        this.router.url.includes(clientAdminRoutePaths.editDocument) ||
        this.router.url.includes(clientAdminRoutePaths.viewDocument)
      ) {
        const clientAdminId =
          this.gs.userDetails?.id ??
          JSON.parse(<string>localStorage.getItem('userDetails'))?.id;
        const documentId = +route['document-id'];

        if (isNaN(documentId)) {
          this.router.navigate([`/404`]);
          return;
        }

        this.gs.breadcrumbs = [
          {
            title: 'User',
            routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.users}`,
          },
          {
            title: 'Document',
            routerLink: `/${this.globalRoutes.client_admin}/${this.globalRoutes.documents}`,
          },
        ];

        if(this.router.url.includes(clientAdminRoutePaths.viewDocument)) {
          this.isView = true;
          this.isEdit = false
          this.documentService.isView = true;
          this.documentService.isEdit = false;
        } else {
          this.isView = false;
          this.isEdit = true
          this.documentService.isView = false;
          this.documentService.isEdit = true;
        }

        this.isClientAdmin = true;
        this.clientAdminId = clientAdminId;
        this.editViewId = documentId;
        this.documentService.isClientEdit = this.isEdit;
        this.documentService.isClientView = this.isView;
        this.documentService.clientAdminId = clientAdminId;

        this.gs.breadcrumbs.push(
          {
            title: '-',
          },
        );

        this.documentService.getDocumentDetails(this.editViewId, true);
        this.documentService.editViewId = this.editViewId;
        return;
      }

      this.gs.breadcrumbs = [
        {
          title: 'Document',
          routerLink: `/${this.globalRoutes.documents}`,
        },
      ];

      if (this.router.url.includes(documentRoutePaths.createDocument)) {
        this.isEdit = false;

        this.gs.breadcrumbs.push({
          title: 'Create Document',
        });

        this.documentService.updateDetails(undefined);
        this.documentService.documentDetails = undefined;
        this.documentService.isEdit = false;
        this.documentService.editViewId = undefined;

        this.title.setTitle('Create Document: Wingman');
        return;
      }

      if (isNaN(+route['id'])) {
        this.message.error('Invalid Operation');
        this.router.navigate(['/', this.globalRoutes.documents]);
        return;
      }

      if(this.router.url.includes(documentRoutePaths.viewDocument)) {
        this.isEdit = false;
        this.isView = true;
        this.editViewId = +route['id'];
        this.documentService.isEdit = false;
        this.documentService.isView = true;
        this.documentService.editViewId = this.editViewId;
        this.title.setTitle('View Document: Wingman');
      } else {
        this.isEdit = true;
        this.isView = false;
        this.editViewId = +route['id'];
        this.documentService.isEdit = true;
        this.documentService.isView = false;
        this.documentService.editViewId = this.editViewId;
        this.title.setTitle('View Document: Wingman');
      }

      this.documentService.getDocumentDetails(this.editViewId);

      this.gs.breadcrumbs.push(
        {
          title: '-',
        },
      );
    });

    this.route.queryParams.subscribe((params) => {
      const tabIndex = params['tab'] || 0; // Default to the first tab
      this.tabIndex = tabIndex !== -1 ? tabIndex : 0;
    });
  }

  onTabChange(index: number) {
    // console.log(index);
    if (this.isClientAdmin) {
      this.documentService.getDocumentDetails(this.editViewId, true);
      this.documentService.isEdit = false;
      this.documentService.editViewId = this.editViewId;
    } else {
      if (this.isEdit) {
        this.documentService.getDocumentDetails(this.editViewId);
        this.documentService.isEdit = true;
        this.documentService.isView = false;
        this.documentService.editViewId = this.editViewId;
      }
      else if (this.isView) {
        this.documentService.getDocumentDetails(this.editViewId);
        this.documentService.isEdit = false;
        this.documentService.isView = true;
        this.documentService.editViewId = this.editViewId;
      } else {
        this.documentService.updateDetails(undefined);
        this.documentService.isEdit = false;
        this.documentService.isView = false;
        this.documentService.editViewId = undefined;
      }
    }
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: index },
      queryParamsHandling: 'merge', // Preserve other query params
    });
    console.log('isview', this.documentService.isView);
  }

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }
}
