import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../shared/services/global.service';
import { HttpService } from '../../shared/services/http.service';
import { RoutePaths } from '../../shared/RoutePaths';
import { ActivatedRoute, Router } from '@angular/router';
import { documentRoutePaths } from '../shared/DocumentRoutePaths';
import { DocumentsService } from '../shared/services/documents.service';

@Component({
  selector: 'app-add-edit-document',
  templateUrl: './add-edit-document.component.html',
  styleUrl: './add-edit-document.component.scss',
})
export class AddEditDocumentComponent implements OnInit, OnDestroy {
  private readonly message = inject(NzMessageService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly gs = inject(GlobalService);
  private readonly http = inject(HttpService);
  protected readonly documentService = inject(DocumentsService);

  protected readonly globalRoutes = new RoutePaths();

  isEdit: boolean = false;
  editId!: number;

  tabIndex: number = 0;

  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: 'Document',
        routerLink: `/${this.globalRoutes.documents}`,
      },
    ];
    this.gs.gOptions = [];

    this.route.params.subscribe((route) => {
      if (this.router.url.includes(documentRoutePaths.createDocument)) {
        this.isEdit = false;

        this.gs.breadcrumbs.push({
          title: 'Create Document',
        });

        this.documentService.updateDetails(undefined);
        this.documentService.isEdit = false;
        this.documentService.editId = undefined;

        return;
      }

      if (isNaN(+route['id'])) {
        this.message.error('Invalid Operation');
        this.router.navigate(['/', this.globalRoutes.documents]);
        return;
      }

      this.isEdit = true;
      this.editId = +route['id'];

      this.documentService.getDocumentDetails(this.editId);
      this.documentService.isEdit = true;
      this.documentService.editId = this.editId;

      this.gs.breadcrumbs.push(
        {
          title: '-',
        },
        {
          title: 'Edit',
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
    if (this.isEdit) {
      this.documentService.getDocumentDetails(this.editId);
      this.documentService.isEdit = true;
      this.documentService.editId = this.editId;
    } else {
      this.documentService.updateDetails(undefined);
      this.documentService.isEdit = false;
      this.documentService.editId = undefined;
    }
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: index },
      queryParamsHandling: 'merge', // Preserve other query params
    });
  }

  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.gOptions = [];
  }
}
