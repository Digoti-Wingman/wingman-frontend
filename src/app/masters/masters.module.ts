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
import { provideQuillConfig, QuillConfig, QuillModule } from 'ngx-quill';
import Quill from 'quill';
import {
  DeleteIconComponent,
  EditIconComponent,
} from '../shared/components/icon/icon.component';

Quill.register(
  {
    'modules/modules': QuillModule,
  },
  true,
);
Quill.register(
  {
    'modules/theme': QuillModule,
  },
  true,
);

const modules: QuillConfig = {
  modules: {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'], // toggled buttons
      ['blockquote', 'code-block'],
      ['link', 'image', 'video', 'formula'],

      [{ header: 1 }, { header: 2 }], // custom button values
      [{ list: 'ordered' }, { list: 'bullet' }, { list: 'check' }],
      [{ script: 'sub' }, { script: 'super' }], // superscript/subscript
      [{ indent: '-1' }, { indent: '+1' }], // outdent/indent
      [{ direction: 'rtl' }], // text direction

      [{ size: ['small', false, 'large', 'huge'] }], // custom dropdown
      [{ header: [1, 2, 3, 4, 5, 6, false] }],

      [{ color: [] }, { background: [] }], // dropdown with defaults from theme
      [{ font: [] }],
      [{ align: [] }],

      ['clean'], // remove formatting button
    ],
  },
};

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
    QuillModule.forRoot({
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          [{ align: [] }],
          [{ color: [] }],
          ['bold', 'italic', 'underline', 'strike'], // Add formatting buttons
          [{ list: 'ordered' }, { list: 'bullet' }],
        ],
      },
      theme: 'snow',
    }),
    EditIconComponent,
    DeleteIconComponent,
  ],
  providers: [provideHttpClient()],
})
export class MastersModule {}
