import { Component, inject, OnInit } from '@angular/core';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import { ActivatedRoute } from '@angular/router';
import { RoutePaths } from '../../../shared/RoutePaths';

interface Metric {
  id: string;
  name: string;
  values: Array<{ title: string; uom: string; value: number }>;
}

@Component({
  selector: 'app-view-category-sub-component',
  templateUrl: './view-category-sub-component.component.html',
  styleUrl: './view-category-sub-component.component.scss',
})
export class ViewCategorySubComponentComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  globalRoutes = new RoutePaths();
  categoryName: string = '';
  categoryId!: number;
  subCategoryName: string = '';
  subCategoryId!: number;

  customerChallenges: string[] = [
    'High Operational Costs',
    'Inefficient Resource Allocation',
    'Limited Visibility into metrics',
  ];
  saleEfficiency: string[] = [
    'Automation of Manual Process',
    'Resource Management Tool',
    'Performance Tracking Dashboard',
  ];

  metrics: Metric[] = [
    {
      id: 'b',
      name: 'Baseline',
      values: [
        { title: 'Average revenue per upsell', uom: '₹', value: 1000 },
        { title: 'Average revenue per upsell', uom: '₹', value: 1000 },
      ],
    },
    {
      id: 'i',
      name: 'Improvement',
      values: [
        { title: 'Reduction in Existing Costs', uom: '%', value: 25 },
        { title: 'Reduction in Existing Costs', uom: '%', value: 22 },
      ],
    },
  ];
  selectedPhase: number = 3;

  ngOnInit() {
    this.route.params.subscribe((route) => {
      this.categoryId = route['category-id'];
      this.subCategoryId = route['sub-category-id'];

      this.categoryName = 'Operational Efficiency';
      this.subCategoryName = 'Rationalize Existing Systems';
      // console.log(this.categoryId, this.subCategoryId);
    });
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
