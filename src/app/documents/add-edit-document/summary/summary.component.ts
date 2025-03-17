import {
  Component,
  inject,
  OnInit,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { CategoryScale, Chart, ChartConfiguration } from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { BaseChartDirective } from 'ng2-charts';
import { DocumentsService } from '../../shared/services/documents.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from '../../../shared/services/http.service';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';
import { clientAdminRoutePaths } from '../../../client-admin/shared/ClientAdminRoutePaths';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { GlobalService } from '../../../shared/services/global.service';
import { DeleteConfirmationComponent } from '../../../shared/components/delete-confirmation/delete-confirmation.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { HttpParams } from '@angular/common/http';

Chart.register(CategoryScale, ChartDataLabels);

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrl: './summary.component.scss',
})
export class SummaryComponent implements OnInit {
  readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);
  readonly message = inject(NzMessageService);
  readonly modal = inject(NzModalService);
  readonly http = inject(HttpService);
  readonly fb = inject(FormBuilder);

  documentService = inject(DocumentsService);
  readonly gs = inject(GlobalService);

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

  @ViewChildren(BaseChartDirective) charts!: QueryList<BaseChartDirective>;

  ngOnInit() {
    console.log('isView', this.documentService.isView);
    this.route.params.subscribe((route: any) => {
      if (
        this.router.url.includes(clientAdminRoutePaths.editDocument) ||
        this.router.url.includes(clientAdminRoutePaths.viewDocument)
      ) {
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

        this.isBenefitRangeApplicable =
          value?.benefit_range && value?.benefit_range != 0;

        for (let i = 1; i <= this.horizonValue; i++) {
          this.horizonArray.push(i);
          this.barLineChartData.labels?.push('Year ' + i);
          this.barLineChartData.datasets?.forEach((dataset: any) => {
            dataset?.data?.push(0);
          });
        }

        this.charts?.forEach((chart) => {
          chart?.update();
        });

        this.getDocumentInvestmentOverview();
        this.getValueDriverAnalysis();
        this.getNonMonetizedSummary();
        this.getNonMonetizedCategory();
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
    maintainAspectRatio: true,
    scales: {
      x: {
        // stacked: true,
        grid: {
          display: false,
        },
        // border: {
        //   dash: [5, 5],
        // },
        beginAtZero: true,
      },
      y: {
        grid: {
          display: true,
          // tickBorderDashOffset: 5,
        },
        beginAtZero: true,
        title: {
          display: true,
          text: 'Annual Investments & Benefits',
        },
        ticks: {
          maxTicksLimit: 10,
          callback: (value) => {
            // Chart.js passes the tick value as a string or number.
            const numericValue =
              typeof value === 'string' ? parseFloat(value) : value;
            return this.formatCurrency(numericValue);
          },
        },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: (context) => {
            let value = context.raw || 0;
            return `${context.dataset.label}: ${this.documentService.documentDetails?.currency} ${value}`;
          },
        },
      },
      datalabels: {
        display: false, // Disable for charts that shouldn't show these labels
      },
    },
  };

  roi: any;
  npv: any;
  paybackPeriod: any;
  isInvestmentLoading: boolean = false;
  isBenefitRangeApplicable = false;
  getDocumentInvestmentOverview() {
    this.isInvestmentLoading = true;
    this.http
      .getApi(
        `${documentsApiPaths.documentInvestmentOverview}/${this.documentId}/total/`,
      )
      .subscribe({
        next: (res: any) => {
          this.financialSummary = res?.table_values;

          this.barLineChartData.datasets[1].data = res?.table_values?.find(
            (data: any) => data?.name?.toLowerCase() === 'investments',
          )?.values;

          if (this.isBenefitRangeApplicable) {
            this.barLineChartData.datasets[0].data = res?.table_values
              ?.find((data: any) => data?.name?.toLowerCase() === 'benefits')
              ?.values?.map((value: any) => (value?.min + value?.max) / 2);
            this.barLineChartData.datasets[2].data = res?.table_values
              ?.find(
                (data: any) => data?.name?.toLowerCase() === 'net benefits',
              )
              ?.values?.map((value: any) => (value?.min + value?.max) / 2);
          } else {
            this.barLineChartData.datasets[0].data = res?.table_values?.find(
              (data: any) => data?.name?.toLowerCase() === 'benefits',
            )?.values;
            this.barLineChartData.datasets[2].data = res?.table_values?.find(
              (data: any) => data?.name?.toLowerCase() === 'net benefits',
            )?.values;
          }

          this.charts?.forEach((chart) => {
            chart.update();
          });

          this.roi = res?.roi;
          this.npv = res?.npv;
          this.paybackPeriod = res?.payback_period;

          this.isInvestmentLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isInvestmentLoading = false;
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

  formatCurrency(value: number): string {
    const absValue = Math.abs(value); // Handle negative values without showing a negative sign

    if (absValue >= 1e9) {
      const formatted = absValue / 1e9;
      return (
        `${this.documentService.documentDetails?.currency} ${value < 0 ? '-' : ''}` +
        (Number.isInteger(formatted)
          ? formatted.toFixed(0)
          : formatted.toFixed(1)) +
        'B'
      );
    } else if (absValue >= 1e6) {
      const formatted = absValue / 1e6;
      return (
        `${this.documentService.documentDetails?.currency} ${value < 0 ? '-' : ''}` +
        (Number.isInteger(formatted)
          ? formatted.toFixed(0)
          : formatted.toFixed(1)) +
        'M'
      );
    } else if (absValue >= 1e3) {
      const formatted = absValue / 1e3;
      return (
        `${this.documentService.documentDetails?.currency} ${value < 0 ? '-' : ''}` +
        (Number.isInteger(formatted)
          ? formatted.toFixed(0)
          : formatted.toFixed(1)) +
        'K'
      );
    } else {
      return (
        `${this.documentService.documentDetails?.currency} ${value < 0 ? '-' : ''}` +
        absValue
      );
    }
  }

  // Tab 2
  analysisTabIndex: number = 0;
  isOperationTab: boolean = false;
  valueDriverAnalysisData: any[] = [];

  getValueDriverAnalysis() {
    this.getMonetaryAndOperationalBenefits();
  }

  selectedProducts: string[] = [];
  allProducts: string[] = [];
  isBenefitsLoading: boolean = false;
  getMonetaryAndOperationalBenefits() {
    this.isBenefitsLoading = true;

    let params = new HttpParams();

    if (this.selectedProducts.length > 0) {
      this.selectedProducts.forEach((value) => {
        params = params.append('products', value);
      });
    }

    this.http
      .getApi(
        `${documentsApiPaths.documentValueDriverAnalysis}/${this.documentId}/${documentsApiPaths.monetaryAndOperationalBenefits}/`,
        params,
      )
      .subscribe({
        next: (res: any) => {
          this.allProducts = res?.data?.products;
          this.valueDriverAnalysisData = res?.data?.value_driver_analysis;
          this.updateAnalysisCharts();
          this.isBenefitsLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isBenefitsLoading = false;
        },
      });
  }

  onClickProduct(product: string) {
    if (this.selectedProducts.includes(product)) {
      this.selectedProducts.splice(this.selectedProducts.indexOf(product), 1);
    } else {
      this.selectedProducts.push(product);
    }
  }

  removeSelectedProduct(index: number) {
    this.selectedProducts.splice(index, 1);
    this.getMonetaryAndOperationalBenefits();
  }

  updateAnalysisCharts() {
    const currentProduct = this.valueDriverAnalysisData[this.analysisTabIndex];

    const {
      top5Components: components,
      sumOfRest: sum,
      sumOfBenefits,
    } = this.processComponents(currentProduct?.categories);

    // console.log(components, 'sum', sum);
    this.horizontalBarChartData.datasets[0].data = components?.map(
      (component) => component?.actual_multi_year_value ?? 0,
    );
    this.doughnutChartData.datasets[0].data = components?.map(
      (component) => component?.percentage_benefits ?? 0,
    );
    this.horizontalBarChartData.labels = components?.map(
      (component) => component?.name ?? '-',
    );
    this.doughnutChartData.labels = components?.map(
      (component) => component?.name ?? '-',
    );

    if (sum !== 0) {
      this.horizontalBarChartData.datasets[0].data.push(sum);
      this.horizontalBarChartData.labels.push('Other Components');
      this.doughnutChartData.datasets[0].data.push(sumOfBenefits);
      this.doughnutChartData.labels.push('Other Components');
    }

    this.charts.forEach((chart) => {
      chart?.update();
    });
  }

  processComponents(categories: any[]) {
    // Flatten all components into a single array
    const allComponents: any[] = categories?.flatMap(
      (category: any) => category?.components,
    );

    // Sort components by `actual_multi_year_value` in descending order
    allComponents?.sort(
      (a, b) => b?.actual_multi_year_value - a?.actual_multi_year_value,
    );

    // Extract the top 5 components
    const top5Components = allComponents?.slice(0, 5);

    // Sum the `actual_multi_year_value` for the remaining components
    const sumOfRest = allComponents
      .slice(5)
      .reduce(
        (sum: number, component: any) =>
          sum + component?.actual_multi_year_value,
        0,
      );
    const sumOfBenefits = allComponents
      .slice(5)
      .reduce(
        (sum: number, component: any) => sum + component?.percentage_benefits,
        0,
      );

    return { top5Components, sumOfRest, sumOfBenefits };
  }

  // Chart Config
  doughnutChartColors = [
    '#9492FF',
    '#0B70BF',
    '#003A68',
    '#327E5F',
    '#FF6384',
    '#36A2EB',
    '#FFCE56',
  ];
  horizontalBarChartData: ChartConfiguration<'bar'>['data'] = {
    // labels: undefined,
    datasets: [
      {
        data: [],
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
        grid: { display: false },
        beginAtZero: true,
        ticks: { display: false },
      },
      y: {
        stacked: true,
        grid: { display: false },
        beginAtZero: true,
        title: { display: true, text: 'Value drivers' },
        ticks: { display: false },
      },
    },
    plugins: {
      datalabels: {
        display: true,
        align: (context: any) => {
          const chart = context.chart;
          const meta = chart.getDatasetMeta(context.datasetIndex).data[
            context.dataIndex
          ];
          const barWidth = meta.width;
          const ctx = chart.ctx;
          const defaultFont = chart.options.font
            ? `${chart.options.font.size || 10}px ${chart.options.font.family || 'sans-serif'}`
            : '10px sans-serif';
          ctx.font = defaultFont;
          const labelWidth = ctx.measureText(context.formattedValue).width;
          return labelWidth < barWidth ? 'center' : 'end';
        },
        anchor: (context: any) => {
          const chart = context.chart;
          const meta = chart.getDatasetMeta(context.datasetIndex).data[
            context.dataIndex
          ];
          const barWidth = meta.width;
          const ctx = chart.ctx;
          const defaultFont = chart.options.font
            ? `${chart.options.font.size || 10}px ${chart.options.font.family || 'sans-serif'}`
            : '10px sans-serif';
          ctx.font = defaultFont;
          const labelWidth = ctx.measureText(context.formattedValue).width;
          return labelWidth < barWidth ? 'center' : 'end';
        },
        color: (context: any) => {
          const chart = context.chart;
          const meta = chart.getDatasetMeta(context.datasetIndex).data[
            context.dataIndex
          ];
          const barWidth = meta.width;
          const ctx = chart.ctx;
          const defaultFont = chart.options.font
            ? `${chart.options.font.size || 10}px ${chart.options.font.family || 'sans-serif'}`
            : '10px sans-serif';
          ctx.font = defaultFont;
          const labelWidth = ctx.measureText(context.formattedValue).width;
          return labelWidth < barWidth ? 'white' : 'black';
        },
        // Update formatter: return dataset label rather than the value.
        formatter: (value, context: any) => {
          return context.chart.data.labels[context.dataIndex];
        },
      },
    },
  };
  doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: this.doughnutChartColors,
      },
    ],
  };
  doughnutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: 84,
    plugins: {
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = '';
            if (label) {
              label += ': ';
            }
            if (context.raw !== null) {
              label += context.raw + '%';
            }
            return label;
          },
        },
      },
      datalabels: {
        display: false, // Disable for charts that shouldn't show these labels
      },
    },
  };

  // Tab 3
  summaryTable: any[] = [];
  yearlyValuesByCategory: any[] = [];

  isAddEditNonMonetizedSummaryModal: boolean = false;
  isEditNonMonetizedSummaryModal: boolean = false;
  currentNonMonetizedSummary: any;

  addEditNonMonetizedSummaryForm = this.fb.group({
    name: [undefined, [Validators.required]],
    value: [undefined, [Validators.required]],
  });

  isSummaryLoading: boolean = false;
  isSummarySaving: boolean = false;
  getNonMonetizedSummary() {
    this.isSummaryLoading = true;
    this.http
      .getApi(`${documentsApiPaths.nonMonetizedSummary}/${this.documentId}/`)
      .subscribe({
        next: (res: any) => {
          this.summaryTable =
            res?.data?.non_monetized_value_driver_summaries ??
            res?.non_monetized_value_driver_summaries;
          this.isSummaryLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isSummaryLoading = false;
        },
      });
  }

  onOpenAddEditNonMonetizedSummaryModal(isEdit: boolean, data?: any) {
    this.isAddEditNonMonetizedSummaryModal = true;
    this.isEditNonMonetizedSummaryModal = isEdit;
    this.currentNonMonetizedSummary = data;

    if (isEdit) {
      this.addEditNonMonetizedSummaryForm.patchValue({
        name: data?.value_driver,
        value: data?.value,
      });
    }
  }

  onSaveNonMonetizedSummary() {
    if (this.addEditNonMonetizedSummaryForm.invalid) {
      this.message.error('Marked fields are mandatory');
      this.gs.markAllFieldsAsDirtyAndTouched(
        this.addEditNonMonetizedSummaryForm,
      );
      return;
    }

    this.isSummarySaving = true;
    const { name, value } = this.addEditNonMonetizedSummaryForm.value;
    const formData = {
      value_driver: name,
      value,
    };

    if (this.isEditNonMonetizedSummaryModal) {
      this.http
        .putApi(
          `${documentsApiPaths.nonMonetizedSummary}/${this.documentId}/${this.currentNonMonetizedSummary?.id}/update/`,
          formData,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success(
              (this.isEditNonMonetizedSummaryModal ? 'Saved' : 'Created') +
                ' Successfully',
            );
            this.getNonMonetizedSummary();
            this.onModalClose();
            this.isSummarySaving = false;
          },
          error: (error: any) => {
            console.log(error);
            this.message.error(error?.error?.message ?? 'Something went wrong');
            this.isSummarySaving = false;
          },
        });
    } else {
      this.http
        .postApi(
          `${documentsApiPaths.nonMonetizedSummary}/create/${this.documentId}/`,
          formData,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success('Non monetized summary added successfully');
            this.getNonMonetizedSummary();
            this.onModalClose();
            this.isSummarySaving = false;
          },
          error: (error: any) => {
            console.log(error);
            this.message.error(error?.error?.message ?? 'Something went wrong');
            this.isSummarySaving = false;
          },
        });
    }
  }

  onClickDeleteSummary(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Value Driver',
        onConfirm: () => this.onDeleteSummary(data),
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

  onDeleteSummary(data: any) {
    this.isSummarySaving = true;
    this.http
      .deleteApi(
        `${documentsApiPaths.nonMonetizedSummary}/${this.documentId}/${data.id}/delete/`,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully');
          this.getNonMonetizedSummary();
          this.modal.closeAll();
          this.isSummarySaving = false;
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isSummarySaving = false;
        },
      });
  }

  isAddEditNonMonetizedCategoryModal = false;
  isEditNonMonetizedCategoryModal = false;
  currentNonMonetizedCategory: any;

  addEditNonMonetizedCategoryForm = this.fb.group({
    name: [undefined, [Validators.required]],
    valueDriver: [undefined, [Validators.required]],
    years: this.fb.array([]),
  });

  get nonMonetizedCategoryYears() {
    return this.addEditNonMonetizedCategoryForm.get('years') as FormArray;
  }

  isCategoryLoading: boolean = false;
  isCategorySaving: boolean = false;
  getNonMonetizedCategory() {
    this.isCategoryLoading = true;
    this.http
      .getApi(`${documentsApiPaths.nonMonetizedCategory}/${this.documentId}/`)
      .subscribe({
        next: (res: any) => {
          this.yearlyValuesByCategory =
            res?.data?.non_monetized_value_driver_categories ??
            res?.non_monetized_value_driver_categories;
          this.isCategoryLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isCategoryLoading = false;
        },
      });
  }

  onOpenAddEditNonMonetizedCategoryModal(isEdit: boolean, data?: any) {
    this.isAddEditNonMonetizedCategoryModal = true;
    this.isEditNonMonetizedCategoryModal = isEdit;
    this.currentNonMonetizedCategory = data;

    if (isEdit) {
      this.addEditNonMonetizedCategoryForm.patchValue({
        name: data?.benefit_category,
        valueDriver: data?.value_driver,
      });
      this.nonMonetizedCategoryYears.clear();
      this.horizonArray?.forEach((value: any, index: number) =>
        this.nonMonetizedCategoryYears.push(
          this.fb.control(data?.years[index]),
        ),
      );
    } else {
      this.nonMonetizedCategoryYears.clear();
      this.horizonArray.forEach((year: any) => {
        this.nonMonetizedCategoryYears.push(this.fb.control(undefined));
      });
    }
  }

  onSaveNonMonetizedCategory() {
    if (this.addEditNonMonetizedCategoryForm.invalid) {
      this.message.error('Marked fields are mandatory');
      this.gs.markAllFieldsAsDirtyAndTouched(
        this.addEditNonMonetizedCategoryForm,
      );
      return;
    }

    this.isCategorySaving = true;
    const { name, valueDriver, years } =
      this.addEditNonMonetizedCategoryForm.value;
    const formData = {
      benefit_category: name,
      value_driver: valueDriver,
      years,
    };

    if (this.isEditNonMonetizedCategoryModal) {
      this.http
        .putApi(
          `${documentsApiPaths.nonMonetizedCategory}/${this.documentId}/${this.currentNonMonetizedCategory?.id}/update/`,
          formData,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success(
              (this.isEditNonMonetizedCategoryModal ? 'Saved' : 'Created') +
                ' Successfully',
            );
            this.getNonMonetizedCategory();
            this.onModalClose();
            this.isCategorySaving = false;
          },
          error: (error: any) => {
            console.log(error);
            this.message.error(error?.error?.message ?? 'Something went wrong');
          },
        });
    } else {
      this.http
        .postApi(
          `${documentsApiPaths.nonMonetizedCategory}/create/${this.documentId}/`,
          formData,
        )
        .subscribe({
          next: (res: any) => {
            this.message.success('Non monetized category added successfully');
            this.getNonMonetizedCategory();
            this.onModalClose();
            this.isCategorySaving = false;
          },
          error: (error: any) => {
            console.log(error);
            this.message.error(error?.error?.message ?? 'Something went wrong');
            this.isCategorySaving = false;
          },
        });
    }
  }

  onClickDeleteCategory(data: any) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: 'Benefit Category',
        onConfirm: () => this.onDeleteCategory(data),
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

  onDeleteCategory(data: any) {
    this.isCategorySaving = true;
    this.http
      .deleteApi(
        `${documentsApiPaths.nonMonetizedCategory}/${this.documentId}/${data.id}/delete/`,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Deleted successfully');
          this.getNonMonetizedCategory();
          this.modal.closeAll();
          this.isCategorySaving = false;
        },
        error: (error: any) => {
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isCategorySaving = false;
        },
      });
  }

  onModalClose() {
    this.isAddEditNonMonetizedSummaryModal = false;
    this.isEditNonMonetizedSummaryModal = false;
    this.addEditNonMonetizedSummaryForm.reset();

    this.isAddEditNonMonetizedCategoryModal = false;
    this.isEditNonMonetizedCategoryModal = false;
    this.addEditNonMonetizedCategoryForm.reset();
  }

  handleCreateOutput() {
    this.http
      .getApi(`${documentsApiPaths.documentCreatePPT}/${this.documentId}/`)
      .subscribe({
        next: (res: any) => {
          const data: any = {};
          data.account_name = res?.data?.document_details?.account_name;
          data.document_name = res?.data?.document_details?.document_name;
          data.disclaimer = res?.data?.document_details?.disclaimer;
          data.strategic_objectives =
            res?.data?.opportunity_overview?.objectives;
          data.challenges = res?.data?.opportunity_overview?.challenges;
          data.solution_capabilities =
            res?.data?.opportunity_overview?.solution_capabilities;

          const all_products =
            res?.data?.summary_value_driver_analysis?.data?.value_driver_analysis?.find(
              (item: any) => item?.product_name === 'all_products',
            );
          all_products.categories = all_products?.categories?.map(
            (category: any) => {
              return {
                name: category?.name,
                value_drivers: category?.components?.map((component: any) => {
                  return {
                    name: component?.name,
                    improvement: {
                      name: component?.im_component_name,
                      value: component?.im_component_value,
                    },
                    annual_value: component?.annual_value,
                    operational_impact:
                      component?.years?.length > 0
                        ? {
                            value:
                              component?.years[component?.years?.length - 1],
                            uom: component?.uom,
                          }
                        : null,
                  };
                }),
              };
            },
          );
          data.all_categories = all_products?.categories;

          const rest_products =
            res?.data?.summary_value_driver_analysis?.data?.value_driver_analysis?.filter(
              (item: any) => item?.product_name !== 'all_products',
            );
          rest_products?.forEach((product: any) => {
            product.categories = product?.categories?.map((category: any) => {
              return {
                name: category?.name,
                value_drivers: category?.components?.map((component: any) => {
                  return {
                    name: component?.name,
                    improvement: {
                      name: component?.im_component_name,
                      value: component?.im_component_value,
                    },
                    annual_value: component?.annual_value,
                    operational_impact:
                      component?.years?.length > 0
                        ? {
                            value:
                              component?.years[component?.years?.length - 1],
                            uom: component?.uom,
                          }
                        : null,
                  };
                }),
              };
            });
          });
          data.value_map = rest_products;

          data.investments = {};
          data.investments.categories = res?.data?.investment_overview
            ?.filter(
              (investment: any) =>
                investment?.category?.toLowerCase() !== 'total',
            )
            ?.map((investment: any) => {
              return {
                name: investment?.category,
                yearly_values: investment?.list_of_years,
                total: investment?.total_year,
              };
            });
          [data.investments.total] = res?.data?.investment_overview
            ?.filter(
              (investment: any) =>
                investment?.category?.toLowerCase() === 'total',
            )
            ?.map((investment: any) => {
              return {
                yearly_values: investment?.list_of_years,
                total: investment?.total_year,
              };
            });

          data.financial_summary = {
            table_data: res?.data?.summary_overview?.table_values,
            roi: res?.data?.summary_overview?.roi,
            npv: res?.data?.summary_overview?.npv,
            payback_period: res?.data?.summary_overview?.payback_period,
          };
          const benefitData = res?.data?.summary_overview?.table_values?.find(
            (category: any) => category?.name?.toLowerCase() === 'benefits',
          );
          if (benefitData?.values?.[0]?.min) {
            data.financial_summary.cumulative_benefit = {};
            data.financial_summary.cumulative_benefit.min = benefitData?.values?.reduce((sum: number, value: any) => sum + value.min, 0);
            data.financial_summary.cumulative_benefit.actual = benefitData?.values?.reduce((sum: number, value: any) => sum + value.actual, 0);
            data.financial_summary.cumulative_benefit.max = benefitData?.values?.reduce((sum: number, value: any) => sum + value.max, 0);
          } else {
            data.financial_summary.cumulative_benefit = benefitData?.values?.reduce((sum: number, value: any) => sum + value, 0);
          }
          const investmentData = res?.data?.summary_overview?.table_values?.find(
            (category: any) => category?.name?.toLowerCase() === 'investments',
          );
          data.financial_summary.cumulative_investments = investmentData?.values?.reduce((sum: number, value: any) => sum + value, 0);

          console.log(data);
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
        },
      });
  }

  protected readonly isNaN = isNaN;
}

let data = {
  document_details: {
    id: 113,
    created_by: {
      id: 7,
      username: 'admin123',
      email: 'admin123@admin.com',
    },
    industry: [
      {
        id: 7,
        created_by: null,
        name: 'General',
        industry_id: 'IND007',
        is_deleted: false,
        created_at: '2024-12-23T05:18:59.501401Z',
      },
    ],
    product: [
      {
        id: 1,
        created_by: null,
        name: 'HRMS',
        product_id: 'PRD001',
        is_deleted: false,
        created_at: '2024-12-11T13:39:03.576396Z',
      },
      {
        id: 2,
        created_by: null,
        name: 'CRM',
        product_id: 'PRD002',
        is_deleted: false,
        created_at: '2024-12-11T13:39:03.873107Z',
      },
      {
        id: 3,
        created_by: null,
        name: 'Middleware',
        product_id: 'PRD003',
        is_deleted: false,
        created_at: '2024-12-11T13:39:04.200300Z',
      },
    ],
    geography: [
      {
        id: 9,
        created_by: null,
        name: 'India',
        geography_id: 'GE001',
        is_deleted: false,
        created_at: '2024-12-13T08:56:31.592359Z',
      },
    ],
    account_name: 'New Doc',
    opportunity_id: 'null',
    document_name: 'Test Doc',
    company_logo_image: '/media/company_logos/My_color_palette.png',
    currency: 'USD',
    currency_value: 1,
    planning_range: 3,
    benefit_range: 1,
    implementation_months: null,
    cost_of_capital: null,
    read_collaborators: null,
    read_collaborators_list: null,
    write_collaborators: null,
    write_collaborators_list: null,
    is_deleted: false,
    created_at: '2025-02-24T14:20:21.760760Z',
    client_relationship_id: 32,
  },
  opportunity_overview: {
    id: 28,
    created_by: {
      id: 7,
      username: 'admin123',
      email: 'admin123@admin.com',
    },
    objectives: null,
    challenges: null,
    solution_capabilities: null,
    customer_stories: null,
    is_deleted: false,
    created_at: '2025-02-26T11:05:54.852146Z',
    document_detail: 113,
  },
  investment_overview: [
    {
      id: 139,
      category: 'Test add',
      list_of_years: [150000, 200000, 400000],
      total_year: 750000,
      is_deleted: false,
      created_at: '2025-03-05T05:10:26.177685Z',
      document_detail: 113,
      created_by: 7,
    },
    {
      id: 140,
      category: 'test 2',
      list_of_years: [1000000, 2000000, 5000000],
      total_year: 8000000,
      is_deleted: false,
      created_at: '2025-03-05T05:12:10.184124Z',
      document_detail: 113,
      created_by: 7,
    },
    {
      id: 127,
      category: 'total',
      list_of_years: [1151000, 2220000, 5425000],
      total_year: 8796000,
      is_deleted: false,
      created_at: '2025-02-26T10:49:58.548115Z',
      document_detail: 113,
      created_by: 7,
    },
    {
      id: 126,
      category: 'Cate 1',
      list_of_years: [1000, 20000, 25000],
      total_year: 46000,
      is_deleted: false,
      created_at: '2025-02-26T10:49:58.534568Z',
      document_detail: 113,
      created_by: 7,
    },
  ],
  value_driver_categories: {
    success: true,
    data: {
      products: ['HRMS', 'CRM', 'Middleware', 'all_products'],
      value_driver_analysis: [
        {
          product_id: 1,
          product_name: 'HRMS',
          categories: [
            {
              client_value_driver_category_master: {
                id: 53,
                product: {
                  id: 1,
                  created_by: null,
                  name: 'HRMS',
                  product_id: 'PRD001',
                  is_deleted: false,
                  created_at: '2024-12-11T13:39:03.576396Z',
                },
                name: 'Business Growth',
                cvdcm_id: 'CVDM004',
                value_driver_category_master_id: 'VDCM001',
                client: 32,
                created_by: 5,
                document_category_id: 307,
                dvdc_id: 'DVDC164',
                components: [
                  {
                    id: 48,
                    name: 'new component 03-01',
                    product: 1,
                    cvdcmc_id: 'CVDMC010',
                    component_steady_state_value: '540000000.0',
                    component_annual_value: 324000000,
                    component_operational_benefit: '25',
                  },
                  {
                    id: 49,
                    name: 'Driver Component 111',
                    product: 1,
                    cvdcmc_id: 'CVDMC011',
                    component_steady_state_value: '17280000.0',
                    component_annual_value: 10368000,
                    component_operational_benefit: '40',
                    data_in_document: [
                      {
                        document_category_id: 307,
                        dvdc_id: 'DVDC164',
                        id: 324,
                        dvdcc_id: 'DVDCC145',
                      },
                    ],
                  },
                  {
                    id: 174,
                    name: 'New test edit comp',
                    product: 1,
                    cvdcmc_id: null,
                    dvdcc_id: 'DVDCC079',
                    component_steady_state_value: '0.2',
                    component_annual_value: 0.12,
                    component_operational_benefit: '20',
                    data_in_document: [
                      {
                        document_category_id: 307,
                        dvdc_id: 'DVDC164',
                        id: 174,
                        dvdcc_id: 'DVDCC079',
                      },
                    ],
                  },
                ],
                total_component_steady_state_value: 557280000.2,
                total_component_annual_value: 334368000.12,
              },
            },
            {
              client_value_driver_category_master: {
                id: 54,
                product: {
                  id: 1,
                  created_by: null,
                  name: 'HRMS',
                  product_id: 'PRD001',
                  is_deleted: false,
                  created_at: '2024-12-11T13:39:03.576396Z',
                },
                name: 'Test add api',
                cvdcm_id: 'CVDM005',
                value_driver_category_master_id: 'VDCM006',
                client: 32,
                created_by: 3,
                document_category_id: 308,
                dvdc_id: 'DVDC165',
                components: [
                  {
                    id: 50,
                    name: 'Driver Component 111',
                    product: 1,
                    cvdcmc_id: 'CVDMC012',
                    component_steady_state_value: '17280000.0',
                    component_annual_value: 10368000,
                    component_operational_benefit: '40',
                    data_in_document: [
                      {
                        document_category_id: 308,
                        dvdc_id: 'DVDC165',
                        id: 325,
                        dvdcc_id: 'DVDCC146',
                      },
                    ],
                  },
                ],
                total_component_steady_state_value: 17280000,
                total_component_annual_value: 10368000,
              },
            },
          ],
        },
        {
          product_id: null,
          product_name: 'all_products',
          categories: [
            {
              client_value_driver_category_master: {
                id: 53,
                product: {
                  id: 1,
                  created_by: null,
                  name: 'HRMS',
                  product_id: 'PRD001',
                  is_deleted: false,
                  created_at: '2024-12-11T13:39:03.576396Z',
                },
                name: 'Business Growth',
                cvdcm_id: 'CVDM004',
                value_driver_category_master_id: 'VDCM001',
                client: 32,
                created_by: 5,
                document_category_id: 307,
                dvdc_id: 'DVDC164',
                components: [
                  {
                    id: 48,
                    name: 'new component 03-01',
                    product: 1,
                    cvdcmc_id: 'CVDMC010',
                    component_steady_state_value: '540000000.0',
                    component_annual_value: 324000000,
                    component_operational_benefit: '25',
                  },
                  {
                    id: 49,
                    name: 'Driver Component 111',
                    product: 1,
                    cvdcmc_id: 'CVDMC011',
                    component_steady_state_value: '17280000.0',
                    component_annual_value: 10368000,
                    component_operational_benefit: '40',
                    data_in_document: [
                      {
                        document_category_id: 307,
                        dvdc_id: 'DVDC164',
                        id: 324,
                        dvdcc_id: 'DVDCC145',
                      },
                    ],
                  },
                  {
                    id: 174,
                    name: 'New test edit comp',
                    product: 1,
                    cvdcmc_id: null,
                    dvdcc_id: 'DVDCC079',
                    component_steady_state_value: '0.2',
                    component_annual_value: 0.12,
                    component_operational_benefit: '20',
                    data_in_document: [
                      {
                        document_category_id: 307,
                        dvdc_id: 'DVDC164',
                        id: 174,
                        dvdcc_id: 'DVDCC079',
                      },
                    ],
                  },
                ],
                total_component_steady_state_value: 557280000.2,
                total_component_annual_value: 334368000.12,
              },
            },
            {
              client_value_driver_category_master: {
                id: 54,
                product: {
                  id: 1,
                  created_by: null,
                  name: 'HRMS',
                  product_id: 'PRD001',
                  is_deleted: false,
                  created_at: '2024-12-11T13:39:03.576396Z',
                },
                name: 'Test add api',
                cvdcm_id: 'CVDM005',
                value_driver_category_master_id: 'VDCM006',
                client: 32,
                created_by: 3,
                document_category_id: 308,
                dvdc_id: 'DVDC165',
                components: [
                  {
                    id: 50,
                    name: 'Driver Component 111',
                    product: 1,
                    cvdcmc_id: 'CVDMC012',
                    component_steady_state_value: '17280000.0',
                    component_annual_value: 10368000,
                    component_operational_benefit: '40',
                    data_in_document: [
                      {
                        document_category_id: 308,
                        dvdc_id: 'DVDC165',
                        id: 325,
                        dvdcc_id: 'DVDCC146',
                      },
                    ],
                  },
                ],
                total_component_steady_state_value: 17280000,
                total_component_annual_value: 10368000,
              },
            },
          ],
        },
      ],
    },
    message: 'Request Completed!',
  },
  summary_overview: {
    table_values: [
      {
        name: 'Investments',
        total: 8796000,
        values: [1151000, 2220000, 5425000],
      },
      {
        name: 'Benefits',
        total: {
          actual: 20736000,
          min: 20528640,
          max: 20943360,
        },
        values: [
          {
            actual: 3456000,
            min: 3421440,
            max: 3490560,
          },
          {
            actual: 6912000,
            min: 6842880,
            max: 6981120,
          },
          {
            actual: 10368000,
            min: 10264320,
            max: 10471680,
          },
        ],
      },
      {
        name: 'Net Benefits',
        total: {
          actual: 11940000,
          min: 11820600,
          max: 12059400,
        },
        values: [
          {
            actual: 2305000,
            min: 2281950,
            max: 2328050,
          },
          {
            actual: 4692000,
            min: 4645080,
            max: 4738920,
          },
          {
            actual: 4943000,
            min: 4893570,
            max: 4992430,
          },
        ],
      },
    ],
    roi: {
      actual: 136,
      min: 134,
      max: 137,
    },
    npv: {
      actual: 11940000,
      min: 11820600,
      max: 12059400,
    },
    payback_period: {
      actual: 3,
      min: 3,
      max: 3,
    },
  },
  summary_value_driver_analysis: {
    success: true,
    data: {
      products: ['HRMS', 'CRM', 'Middleware'],
      value_driver_analysis: [
        {
          product_name: 'all_products',
          categories: [
            {
              name: 'Test add api',
              components: [
                {
                  name: 'Driver Component 111',
                  annual_value: 17280000,
                  min_annual_value: 17107200,
                  max_annual_value: 17452800,
                  actual_multi_year_value: 10368000,
                  min_multi_year_value: 10264320,
                  max_multi_year_value: 10471680,
                  percentage_benefits: 50,
                },
              ],
            },
            {
              name: 'Business Growth',
              components: [
                {
                  name: 'Driver Component 111',
                  annual_value: 17280000,
                  min_annual_value: 17107200,
                  max_annual_value: 17452800,
                  actual_multi_year_value: 10368000,
                  min_multi_year_value: 10264320,
                  max_multi_year_value: 10471680,
                  percentage_benefits: 50,
                },
                {
                  name: 'New test edit comp',
                  annual_value: {
                    actual: 0,
                    min: 0,
                    max: 0,
                  },
                  min_annual_value: 0,
                  max_annual_value: 0,
                  actual_multi_year_value: 0,
                  min_multi_year_value: 0,
                  max_multi_year_value: 0,
                  percentage_benefits: 0,
                  uom: '%',
                  years: [2, 4, 6],
                  im_component_name: 'test improv',
                  ph1_component_name: 'Phase',
                },
              ],
            },
          ],
        },
        {
          product_name: 'HRMS',
          categories: [
            {
              name: 'Test add api',
              components: [
                {
                  name: 'Driver Component 111',
                  annual_value: 17280000,
                  min_annual_value: 17107200,
                  max_annual_value: 17452800,
                  actual_multi_year_value: 10368000,
                  min_multi_year_value: 10264320,
                  max_multi_year_value: 10471680,
                  percentage_benefits: 50,
                },
              ],
            },
            {
              name: 'Business Growth',
              components: [
                {
                  name: 'Driver Component 111',
                  annual_value: 17280000,
                  min_annual_value: 17107200,
                  max_annual_value: 17452800,
                  actual_multi_year_value: 10368000,
                  min_multi_year_value: 10264320,
                  max_multi_year_value: 10471680,
                  percentage_benefits: 50,
                },
                {
                  name: 'New test edit comp',
                  annual_value: {
                    actual: 0,
                    min: 0,
                    max: 0,
                  },
                  min_annual_value: 0,
                  max_annual_value: 0,
                  actual_multi_year_value: 0,
                  min_multi_year_value: 0,
                  max_multi_year_value: 0,
                  percentage_benefits: 0,
                  uom: '%',
                  years: [2, 4, 6],
                  im_component_name: 'test improv',
                  ph1_component_name: 'Phase',
                },
              ],
            },
          ],
        },
      ],
    },
    message: 'Request Completed!',
  },
};
