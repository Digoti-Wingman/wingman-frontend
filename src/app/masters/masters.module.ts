import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { MastersRoutingModule } from './masters-routing.module';
import { NgZorroAntdModule } from '../ng-zorro.module';

import { IndustryComponent } from './industry/industry.component';
import { ProductComponent } from './product/product.component';
import { InputAssumptionsComponent } from './input-assumptions/input-assumptions.component';
import { ValueDriverCategoryComponent } from './value-driver-category/value-driver-category.component';
import { FocusGeographyComponent } from './focus-geography/focus-geography.component';
import { ViewCategorySubComponentComponent } from './value-driver-category/view-category-sub-component/view-category-sub-component.component';
import { ViewCategoryComponent } from './value-driver-category/view-category/view-category.component';
import { AddEditCategoryComponent } from './value-driver-category/add-edit-category/add-edit-category.component';
import { AddEditCategorySubComponentComponent } from './value-driver-category/add-edit-category-sub-component/add-edit-category-sub-component.component';
import { AddEditAssumptionComponent } from './input-assumptions/add-edit-assumption/add-edit-assumption.component';

@NgModule({
  declarations: [
    IndustryComponent,
    ProductComponent,
    InputAssumptionsComponent,
    ValueDriverCategoryComponent,
    FocusGeographyComponent,
    ViewCategorySubComponentComponent,
    ViewCategoryComponent,
    AddEditCategoryComponent,
    AddEditCategorySubComponentComponent,
    AddEditAssumptionComponent,
  ],
  imports: [CommonModule, FormsModule, MastersRoutingModule, NgZorroAntdModule],
  providers: [provideHttpClient()],
})
export class MastersModule {}
