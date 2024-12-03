import { Component } from '@angular/core';
import { valueDriverCategoryRoute } from '../../shared/MastersRoutePaths';
import { RoutePaths } from '../../../shared/RoutePaths';

@Component({
  selector: 'app-edit-category',
  templateUrl: './edit-category.component.html',
  styleUrl: './edit-category.component.scss',
})
export class EditCategoryComponent {
  protected readonly globalRoutes = new RoutePaths();

  categoryName: string = 'Operational Efficiency';

  protected readonly valueDriverCategoryRoute = valueDriverCategoryRoute;
}
