import { Component, inject, OnInit } from '@angular/core';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import { ActivatedRoute, Router } from '@angular/router';
import { RoutePaths } from '../../../shared/RoutePaths';
import { GlobalService } from '../../../shared/services/global.service';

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
  private readonly router = inject(Router);
  private readonly gs = inject(GlobalService);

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
  selectedPhase!: number;

  ngOnInit() {
    this.route.params.subscribe((route) => {
      if (isNaN(+route['category-id']) || isNaN(+route['sub-category-id'])) {
        this.router.navigate([
          '/',
          this.globalRoutes.masters,
          valueDriverCategoryRoute,
        ]);
        return;
      }

      this.categoryId = +route['category-id'];
      this.subCategoryId = +route['sub-category-id'];

      this.categoryName = 'Operational Efficiency';
      this.subCategoryName = 'Rationalize Existing Systems';

      this.gs.breadcrumbs = [
        {
          title: 'Value Driver Category',
          routerLink: '/masters/value-driver-category',
        },
        {
          title: 'Operational Efficiency',
          routerLink: '/masters/value-driver-category/view/1',
        },
        {
          title: 'Rationalize Existing Systems',
          routerLink: '/masters/value-driver-category/1/view/1',
        },
        {
          title: 'View',
        },
      ];

      this.gs.g_options = [
        {
          type: 'button',
          title: 'Edit Sub Component',
          isEditIcon: true,
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/edit/${this.subCategoryId}`,
        },
      ];
    });
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
