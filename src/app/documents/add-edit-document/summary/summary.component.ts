import {
  AfterViewInit,
  Component,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { DocumentsService } from '../../shared/services/documents.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrl: './summary.component.scss',
})
export class SummaryComponent implements OnInit, AfterViewInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  message = inject(NzMessageService);

  documentService = inject(DocumentsService);

  tabIndex: number = 0;
  documentId!: number;
  horizon: number = 3;
  horizonArray: any[] = [null, null, null];

  financialSummary: any[] = [
    { name: 'Investments', total: 1000, yearlyValues: [500, 400, 100] },
    { name: 'Benefits', total: 1000, yearlyValues: [500, 400, 100] },
    { name: 'Net Benefits', total: 1000, yearlyValues: [500, 400, 100] },
  ];

  ngOnInit() {
    this.route.params.subscribe((route: any) => {
      this.documentId = +route['id'];
      // this.getDocumentValueDrivers();
    });

    this.documentService.documentSubject.subscribe((value) => {
      if (value) {
        // this.horizon = +value?.planning_range;
        // this.horizonArray = [];
        // for (let i = 0; i < this.horizon; i++) {
        //   this.horizonArray.push(null);
        // }
      }
    });
  }

  // Tab 1
  // Chart Config
  barLineChartData: ChartConfiguration<'bar' | 'line'>['data'] = {
    labels: ['2006', '2007', '2008', '2009', '2010', '2011', '2012'],
    datasets: [
      {
        data: [65, 59, 80, 81, 56, 55, 40],
        label: 'Series A',
        type: 'bar',
        backgroundColor: this.mixWithWhite('#80C7FF', 0.7),
        borderRadius: 60,
        barThickness: 32,
      },
      {
        data: [32, 80, 40, 20, 36, 88, 56],
        label: 'Series B',
        type: 'bar',
        backgroundColor: this.mixWithWhite('#327E5F', 0.7),
        borderRadius: 60,
        barThickness: 32,
      },
      {
        data: [28, 48, 40, 19, 86, 27, 90],
        label: 'Series C',
        type: 'line',
        borderDash: [5, 5],
        tension: 0.3,
        fill: true,
        backgroundColor: 'rgba(0,0,0,0)',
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

  ngAfterViewInit() {
    this.applyGradient();
  }

  @ViewChild(BaseChartDirective) chart: BaseChartDirective | undefined;
  applyGradient() {
    if (this.chart) {
      const chart = this.chart.chart; // Access the chart instance
      const ctx = chart?.ctx; // Canvas context
      const gradient = ctx?.createLinearGradient(0, 0, 0, chart?.height ?? 100);

      // Define gradient colors
      gradient?.addColorStop(0, 'rgba(148, 146, 255, 0.5)'); // Light blue
      gradient?.addColorStop(1, 'rgba(148, 146, 255, 0.08)'); // Transparent

      // Apply gradient to the dataset
      this.barLineChartData.datasets[2].backgroundColor = gradient;

      // Update the chart to apply changes
      chart?.update();
    }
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
