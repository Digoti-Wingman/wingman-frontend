import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../../shared/services/global.service';
import { HttpService } from '../../../shared/services/http.service';
import { DocumentsService } from '../../shared/services/documents.service';

@Component({
  selector: 'app-value-drivers',
  templateUrl: './value-drivers.component.html',
  styleUrl: './value-drivers.component.scss',
})
export class ValueDriversComponent implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  message = inject(NzMessageService);

  gs = inject(GlobalService);
  http = inject(HttpService);
  documentService = inject(DocumentsService);

  documentId!: number;

  ngOnInit() {
    this.route.params.subscribe((route: any) => {
      this.documentId = +route['id'];
      this.getDocumentValueDrivers();
    });

    this.documentService.documentSubject.subscribe((value: any) => {
      if (value) {
      }
    });
  }

  valueDriverTabIndex: number = 0;
  valueDrivers: any;
  displayValueDrivers: any;
  filterValueDriverSearch: string = '';
  filterValueDriverIndustry: any;
  filterValueDriverGeography: any;

  isView: boolean = false;
  getDocumentValueDrivers() {}

  onFilterValueDrivers() {}

  searchValueDriver(
    productIndex: number,
    categoryIndex: number,
    text: string,
  ) {}

  checkSelection(
    productIndex: number,
    categoryIndex: number,
    componentIndex: number,
  ) {
    return false;
  }

  postSaveValueDriverComponent(
    productIndex: number,
    categoryIndex: number,
    componentIndex: number,
    status: boolean,
  ) {}

  onViewClientComponent(
    productIndex: number,
    categoryIndex: number,
    componentIndex: number,
  ) {}

  checkAllSelection(productIndex: number, categoryIndex: number) {
    return false;
  }

  postSaveAllComponents(
    productIndex: number,
    categoryIndex: number,
    status: boolean,
  ) {}
}
