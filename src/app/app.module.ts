import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { IconsProviderModule } from './icons-provider.module';
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { en_US } from 'ng-zorro-antd/i18n';
import { NgOptimizedImage, registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { NgZorroAntdModule } from './ng-zorro.module';
import { BreadcrumbsComponent } from './shared/components/breadcrumbs/breadcrumbs.component';
import { QuillModule } from 'ngx-quill';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { authInterceptor } from './shared/interceptors/auth.interceptor';
registerLocaleData(en);

@NgModule({
  declarations: [AppComponent, BreadcrumbsComponent, PageNotFoundComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    IconsProviderModule,
    FormsModule,
    NgOptimizedImage,
    NgZorroAntdModule,
    QuillModule.forRoot({
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          [{ align: [] }],
          [{ color: [] }],
          ['bold', 'italic', 'underline', 'strike'], // Add formatting buttons
          [{ list: 'bullet' }, { list: 'ordered' }],
        ],
      },
      placeholder: 'Write something...',
      theme: 'snow',
      // customOptions: [{
      //   import: 'format/spellcheck',
      //   whitelist: ['spellcheck'],
      // }]
    }),
    ReactiveFormsModule,
  ],
  providers: [
    { provide: NZ_I18N, useValue: en_US },
    provideAnimationsAsync(),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
