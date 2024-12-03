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
import { AddEditAssumptionComponent } from './input-assumptions/add-edit-assumption/add-edit-assumption.component';
import { ViewCategoryComponent } from './value-driver-category/view-category/view-category.component';
import { ViewCategorySubComponentComponent } from './value-driver-category/view-category-sub-component/view-category-sub-component.component';
import { AddEditCategorySubComponentComponent } from './value-driver-category/add-edit-category-sub-component/add-edit-category-sub-component.component';
import { AddCategoryComponent } from './value-driver-category/add-category/add-category.component';
import { EditCategoryComponent } from './value-driver-category/edit-category/edit-category.component';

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

  // First Child Routes
  {
    path: inputAssumptionsRoute,
    children: [
      {
        path: 'add',
        component: AddEditAssumptionComponent,
        // canActivate: [],
        data: {
          // permissions: {
          //   only: ['Add_Input_Assumption']
          // }
        },
      },
      {
        path: 'edit/:id',
        component: AddEditAssumptionComponent,
        // canActivate: [],
        data: {
          // permissions: {
          //   only: ['Add_Input_Assumption']
          // }
        },
      },
    ],
  },
  {
    path: valueDriverCategoryRoute,
    children: [
      {
        path: 'add',
        component: AddCategoryComponent,
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        },
      },
      {
        path: 'edit/:category-id',
        component: EditCategoryComponent,
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        },
      },
      {
        path: 'view/:category-id',
        component: ViewCategoryComponent,
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        },
      },
    ],
  },

  // Second Child Routes
  {
    path: valueDriverCategoryRoute,
    children: [
      {
        path: ':category-id',
        children: [
          // {
          //   path: '',
          //   pathMatch: 'full',
          //   redirectTo
          // },
          {
            path: 'view/:sub-category-id',
            component: ViewCategorySubComponentComponent,
            data: {
              // permissions: {
              //   only: ['Leave_Policy'],
              // },
            },
          },
          {
            path: 'add-sub-category',
            component: AddEditCategorySubComponentComponent,
            data: {
              // permissions: {
              //   only: ['Leave_Policy'],
              // },
            },
          },
          {
            path: 'edit/:sub-category-id',
            component: AddEditCategorySubComponentComponent,
            data: {
              // permissions: {
              //   only: ['Leave_Policy'],
              // },
            },
          },
        ],
      },
    ],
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
