import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RoutePaths } from '../shared/RoutePaths';
import { IndustryComponent } from './industry/industry.component';
import {
  focusGeographyRoute,
  industryRoute,
  inputAssumptionsRoute,
  productRoute,
  valueDriverCategoryRoute,
} from './shared/MastersRoutePaths';
import { ProductComponent } from './product/product.component';
import { InputAssumptionsComponent } from './input-assumptions/input-assumptions.component';
import { ValueDriverCategoryComponent } from './value-driver-category/value-driver-category.component';
import { FocusGeographyComponent } from './focus-geography/focus-geography.component';

const globalRoutes = new RoutePaths();

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: `/${globalRoutes.masters}/${industryRoute}`,
  },
  {
    path: industryRoute,
    component: IndustryComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: productRoute,
    component: ProductComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: focusGeographyRoute,
    component: FocusGeographyComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: inputAssumptionsRoute,
    component: InputAssumptionsComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: valueDriverCategoryRoute,
    component: ValueDriverCategoryComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: '**',
    redirectTo: `/${globalRoutes.masters}/${industryRoute}`,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MastersRoutingModule {}
