import {
  Component,
  inject,
  OnInit,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { Chart, ChartConfiguration, CategoryScale } from 'chart.js/auto';
import { BaseChartDirective } from 'ng2-charts';
import { DocumentsService } from '../../shared/services/documents.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from '../../../shared/services/http.service';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';
import {clientAdminRoutePaths} from '../../../client-admin/shared/ClientAdminRoutePaths';

Chart.register(CategoryScale);

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrl: './summary.component.scss',
})
export class SummaryComponent implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  message = inject(NzMessageService);
  http = inject(HttpService);

  documentService = inject(DocumentsService);

  tabIndex: number = 0;
  documentId!: number;
  clientAdminId!: number;
  horizonValue: number = 3;
  horizonArray: any[] = [null, null, null];

  financialSummary: any[] = [
    { name: 'Investments', total: 0, values: [] },
    { name: 'Benefits', total: 0, values: [] },
    { name: 'Net Benefits', total: 0, values: [] },
  ];

  @ViewChildren(BaseChartDirective) charts!:
    | QueryList<BaseChartDirective>;

  ngOnInit() {
    this.route.params.subscribe((route: any) => {
      if(this.router.url.includes(clientAdminRoutePaths.editDocument)) {
        this.documentId = +route['document-id'];
        this.clientAdminId = +route['id'];
      } else {
        this.documentId = +route['id'];
      }
      // this.getDocumentValueDrivers();
    });

    this.documentService.documentSubject.subscribe((value: any) => {
      if (value) {
        this.horizonValue = value?.planning_range;
        this.horizonArray = [];
        this.barLineChartData.labels = [];
        this.barLineChartData.datasets?.forEach((dataset: any) => {
          dataset.data = [];
        });

        for (let i = 1; i <= this.horizonValue; i++) {
          this.horizonArray.push(i);
          this.barLineChartData.labels?.push('Year ' + i);
          this.barLineChartData.datasets?.forEach((dataset: any) => {
            dataset?.data?.push(0);
          });
        }

        this.charts.forEach((chart) => {
          chart?.update();
        });
      }
    });

    this.documentService.documentSubject.subscribe((value) => {
      if (value) {
        this.getDocumentInvestmentOverview();
      }
    });
  }

  // Tab 1
  // Chart Config
  barLineChartData: ChartConfiguration<'bar' | 'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Benefits',
        type: 'bar',
        backgroundColor: this.mixWithWhite('#327E5F', 0.7),
        borderRadius: 60,
        barThickness: 32,
      },
      {
        data: [],
        label: 'Investments',
        type: 'bar',
        backgroundColor: this.mixWithWhite('#80C7FF', 0.7),
        borderRadius: 60,
        barThickness: 32,
      },
      {
        data: [],
        label: 'Net Benefits',
        type: 'line',
        borderDash: [5, 5],
        tension: 0.3,
        fill: true,
        backgroundColor: (context) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;

          if (!chartArea) {
            // Return transparent background if chart area is not ready
            return 'rgba(0,0,0,0)';
          }

          // Create gradient
          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom,
          );
          gradient.addColorStop(0, 'rgba(148, 146, 255, 0.5)'); // Top color
          gradient.addColorStop(1, 'rgba(230, 247, 245, 0.08)'); // Bottom transparent

          return gradient;
        },
        borderColor: '#9492FF',
      },
    ],
  };
  barLineChartOptions: ChartConfiguration<'bar' | 'line'>['options'] = {
    responsive: true,
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        // border: {
        //   dash: [5, 5],
        // },
        beginAtZero: true,
      },
      y: {
        stacked: true,
        grid: {
          display: true,
          // tickBorderDashOffset: 5,
        },
        beginAtZero: true,
        title: {
          display: true,
          text: 'Annual investments & BENEFITS',
        },
      },
    },
  };

  roi: any;
  npv: any;
  paybackPeriod: any;
  getDocumentInvestmentOverview() {
    this.http
      .getApi(
        `${documentsApiPaths.documentInvestmentOverview}/${this.documentId}/total/`,
      )
      .subscribe({
        next: (res: any) => {
          this.financialSummary = res?.table_values;

          this.barLineChartData.datasets[0].data = res?.table_values?.find(
            (data: any) => data?.name?.toLowerCase() === 'benefits',
          )?.values;
          this.barLineChartData.datasets[1].data = res?.table_values?.find(
            (data: any) => data?.name?.toLowerCase() === 'investments',
          )?.values;
          this.barLineChartData.datasets[2].data = res?.table_values?.find(
            (data: any) => data?.name?.toLowerCase() === 'net benefits',
          )?.values;

          this.charts?.forEach((chart) => {
            chart.update();
          });

          this.roi = res?.roi;
          this.npv = res?.npv;
          this.paybackPeriod = res?.payback_period;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  mixWithWhite(hex: string, alpha: number): string {
    // Remove the hash at the start if it's there
    hex = hex.replace('#', '');

    // Parse the hex color into RGB components
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    // Calculate the new RGB values when mixed with white
    const rFinal = Math.round(alpha * r + (1 - alpha) * 255);
    const gFinal = Math.round(alpha * g + (1 - alpha) * 255);
    const bFinal = Math.round(alpha * b + (1 - alpha) * 255);

    // Return the resulting RGBA color
    return `rgba(${rFinal}, ${gFinal}, ${bFinal}, ${alpha})`;
  }

  // Tab 2
  isOperationTab: boolean = false;

  // Chart Config
  horizontalBarChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['2006', '2007', '2008', '2009', '2010', '2011', '2012'],
    datasets: [
      {
        data: [65, 59, 80, 81, 56, 55, 40],
        label: 'Series A',
        type: 'bar',
        backgroundColor: '#0B70BF',
        borderRadius: 60,
        barThickness: 30,
      },
    ],
  };
  horizontalBarChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        border: {
          dashOffset: 5,
        },
        beginAtZero: true,
        ticks: {
          display: false,
        },
      },
      y: {
        stacked: true,
        grid: {
          display: false,
          // tickBorderDashOffset: 5,
        },
        beginAtZero: true,
        title: {
          display: true,
          text: 'Value drivers',
        },
      },
    },
  };
  doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Label 1', 'Label 2', 'Label 3'],
    datasets: [
      {
        data: [30, 50, 20],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
        hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
      },
    ],
  };
  doughnutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: 84,
  };

  yearlyFinancialSummary: any = [
    {
      category_name: 'Cost Takeout',
      components: [
        {
          name: 'Rationale Existing Systems',
          annual_value: 10000,
          steady_state: 3500,
          operational_benefit: Math.random() * 101,
        },
        {
          name: 'Minimize Customer SLA Penalties',
          annual_value: 15000,
          steady_state: 6000,
          operational_benefit: Math.random() * 101,
        },
        {
          name: 'Increase Process Automation',
          annual_value: 12000,
          steady_state: 4000,
          operational_benefit: Math.random() * 101,
        },
        {
          name: 'Improve System Reliability',
          annual_value: 20000,
          steady_state: 7200,
          operational_benefit: Math.random() * 101,
        },
      ],
    },
    {
      category_name: 'Business Growth',
      components: [
        {
          name: 'Customer Acquisition',
          annual_value: 12000,
          steady_state: 3000,
          operational_benefit: Math.random() * 101,
        },
        {
          name: 'Rationale Existing Systems',
          annual_value: 10000,
          steady_state: 3500,
          operational_benefit: Math.random() * 101,
        },
        {
          name: 'Cross-Selling and Upselling',
          annual_value: 15000,
          steady_state: 6000,
          operational_benefit: Math.random() * 101,
        },
        {
          name: 'Product Innovation',
          annual_value: 12000,
          steady_state: 4000,
          operational_benefit: Math.random() * 101,
        },
        {
          name: 'Improve System Reliability',
          annual_value: 20000,
          steady_state: 7200,
          operational_benefit: Math.random() * 101,
        },
      ],
    },
  ];

  // Tab 3
  summaryTable: any[] = [{ name: 'Brand Reputation', value: 'High' }];
  yearlyValuesByCategory: any[] = [
    {
      category: 'Customer Relations',
      value_driver: 'Customer Satisfaction',
      yearlyValues: ['High', '80%', 2000],
    },
  ];
}
