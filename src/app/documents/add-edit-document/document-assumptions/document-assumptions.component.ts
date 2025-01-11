import { Component, inject, OnInit } from '@angular/core';
import { GlobalService } from '../../../shared/services/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpService } from '../../../shared/services/http.service';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-document-assumptions',
  templateUrl: './document-assumptions.component.html',
  styleUrl: './document-assumptions.component.scss',
})
export class DocumentAssumptionsComponent implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  message = inject(NzMessageService);

  gs = inject(GlobalService);
  http = inject(HttpService);

  documentId!: number;

  assumptionTabIndex = 0;
  assumptionData: any[] = [];
  displayAssumptionData: any[] = [];

  filterSearch: string = '';
  filterAssumptionIndustry: any;
  filterAssumptionGeography: any;

  isView: boolean = false;

  ngOnInit() {
    this.route.params.subscribe((route: any) => {
      this.documentId = +route['id'];
      this.getDocumentAssumptions();
    });
  }

  getDocumentAssumptions() {
    this.http
      .getApi(
        `${documentsApiPaths.documentInputAssumptions}/${this.documentId}/`,
      )
      .subscribe({
        next: (res: any) => {
          this.assumptionData = res;
          this.formatAssumptions();
          this.onFilter();
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong.');
        },
      });
  }

  formatAssumptions() {
    this.assumptionData?.forEach((data: any, index: number) => {
      data?.assumptions?.forEach((item: any) => {
        item.industryNames = item?.industry?.map(
          (industry: any) => industry?.name,
        );
        item.geographyNames = item?.geography?.map(
          (geography: any) => geography?.name,
        );
      });
    });
  }

  onFilter() {
    const filterData = JSON.parse(JSON.stringify(this.assumptionData));

    for (let i = 0; i < filterData.length; i++) {
      const data = filterData[i];

      data.assumptions = data?.assumptions
        ?.filter((item: any) =>
          item?.name?.toLowerCase()?.includes(this.filterSearch?.toLowerCase()),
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
    console.log(filterData);
  }

  onProceed() {}
}
