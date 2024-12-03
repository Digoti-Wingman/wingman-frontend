import { Component, inject, OnInit } from '@angular/core';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import { RoutePaths } from '../../../shared/RoutePaths';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-view-category',
  templateUrl: './view-category.component.html',
  styleUrl: './view-category.component.scss',
})
export class ViewCategoryComponent implements OnInit {
  protected readonly globalRoutes = new RoutePaths();
  protected readonly route = inject(ActivatedRoute);
  protected readonly router = inject(Router);
  protected readonly message = inject(NzMessageService);

  categoryName: string = 'Operational Efficiency';
  categoryId!: number;

  valueDrivers: any = [
    {
      id: 1,
      name: 'test 1',
      monetary_benefit: 1000,
      operational_benefit: 1500,
    },
    {
      id: 2,
      name: 'test 2',
      monetary_benefit: 1100,
      operational_benefit: 1600,
    },
    {
      id: 3,
      name: 'test 3',
      monetary_benefit: 1500,
      operational_benefit: 1900,
    },
    {
      id: 4,
      name: 'test 4',
      monetary_benefit: 1200,
      operational_benefit: 1800,
    },
  ];

  ngOnInit() {
    const id = this.route.snapshot.params['category-id'];
    if (isNaN(+id)) {
      this.router.navigate([
        '/',
        this.globalRoutes.masters,
        valueDriverCategoryRoute,
      ]);
      this.message.error('Invalid ID');
      return;
    }

    this.categoryId = +id;
  }

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
