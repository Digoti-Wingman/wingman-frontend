import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { AddEditCategorySubComponentComponent } from './value-driver-category/add-edit-category-sub-component/add-edit-category-sub-component.component';
import { AddEditAssumptionComponent } from './input-assumptions/add-edit-assumption/add-edit-assumption.component';
import { AddCategoryComponent } from './value-driver-category/add-category/add-category.component';
import { EditCategoryComponent } from './value-driver-category/edit-category/edit-category.component';

@NgModule({
  declarations: [
    IndustryComponent,
    ProductComponent,
    InputAssumptionsComponent,
    ValueDriverCategoryComponent,
    FocusGeographyComponent,
    ViewCategorySubComponentComponent,
    ViewCategoryComponent,
    AddEditCategorySubComponentComponent,
    AddEditAssumptionComponent,
    AddCategoryComponent,
    EditCategoryComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    MastersRoutingModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
  ],
  providers: [provideHttpClient()],
})
export class MastersModule {}
