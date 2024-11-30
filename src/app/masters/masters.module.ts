import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndustryComponent } from './industry/industry.component';
import { ProductComponent } from './product/product.component';
import { InputAssumptionsComponent } from './input-assumptions/input-assumptions.component';
import { ValueDriverCategoryComponent } from './value-driver-category/value-driver-category.component';
import { MastersRoutingModule } from './masters-routing.module';
import { FocusGeographyComponent } from './focus-geography/focus-geography.component';
import { NgZorroAntdModule } from '../ng-zorro.module';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    IndustryComponent,
    ProductComponent,
    InputAssumptionsComponent,
    ValueDriverCategoryComponent,
    FocusGeographyComponent,
  ],
  imports: [CommonModule, MastersRoutingModule, NgZorroAntdModule, FormsModule],
  providers: [provideHttpClient()],
})
export class MastersModule {}
