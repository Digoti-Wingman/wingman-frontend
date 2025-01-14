import { Component, inject, OnInit } from '@angular/core';
import { DocumentsService } from '../../shared/services/documents.service';
import { HttpService } from '../../../shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../../shared/services/global.service';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';

@Component({
  selector: 'app-investments',
  templateUrl: './investments.component.html',
  styleUrl: './investments.component.scss',
})
export class InvestmentsComponent implements OnInit {
  message = inject(NzMessageService);
  gs = inject(GlobalService);

  documentService = inject(DocumentsService);
  http = inject(HttpService);

  horizonValue!: number;
  documentId!: number;
  horizonTable: any[] = [];
  investments: any[] = [];
  totalInvestments: any;

  categoryCreate: { name: string; total: string; listOfYears: Array<string> } =
    {
      name: '',
      total: '',
      listOfYears: [],
    };

  ngOnInit() {
    this.documentService.documentSubject.subscribe((value: any) => {
      if (value) {
        this.horizonValue = value?.planning_range;
        for (let i = 1; i <= this.horizonValue; i++) {
          this.horizonTable.push(i);
          this.categoryCreate.listOfYears.push('');
        }
        this.documentId = +value?.id;

        this.getInvestmentsData();
      }
    });
  }

  getInvestmentsData() {
    this.http
      .getApi(`${documentsApiPaths.documentInvestments}/${this.documentId}`)
      .subscribe({
        next: (res: any) => {
          this.investments = res?.investments;

          [this.totalInvestments] = this.investments.splice(
            this.investments?.findIndex(
              (investment: any) =>
                investment.category?.toString()?.toLowerCase() === 'total',
            ),
            1,
          );
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }
}
