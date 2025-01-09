import { Component, inject, OnInit } from '@angular/core';
import { GlobalService } from '../../../shared/services/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RoutePaths } from '../../../shared/RoutePaths';
import { documentRoutePaths } from '../../shared/DocumentRoutePaths';

@Component({
  selector: 'app-document-properties',
  templateUrl: './document-properties.component.html',
  styleUrl: './document-properties.component.scss',
})
export class DocumentPropertiesComponent implements OnInit {
  private readonly message = inject(NzMessageService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly gs = inject(GlobalService);

  protected readonly globalRoutes = new RoutePaths();

  propertiesForm!: FormGroup;

  ngOnInit() {
    this.gs.breadcrumbs[1].title = 'Edited Document';

    this.createForm();
    this.getLists();
  }

  getLists() {
    this.gs.getProductList();
    this.gs.getIndustryList();
  }

  createForm(data?: any) {
    this.propertiesForm = this.fb.group({
      logo: [undefined, [Validators.required]],
      accountName: [data?.account_name, [Validators.required]],
      opportunityId: [data?.opportunity_id, [Validators.required]],
      documentName: [data?.document_name, [Validators.required]],
      currency: [data?.currency, []],
      planningRange: [data?.planning_range, []],
      industry: [data?.industry_id, [Validators.required]],
      product: [data?.product_id, [Validators.required]],
    });
  }

  selectedFile: File | null = null;
  handleChange(info: any) {
    if (info?.file) {
      this.selectedFile = info?.file?.originFileObj;
      this.propertiesForm.get('logo')?.patchValue(info?.file?.originFileObj);
    }
  }

  onClearFile() {
    this.selectedFile = null;
  }

  onCancel() {
    this.router.navigate(['/', this.globalRoutes.documents]);
  }

  onSubmit() {
    this.router.navigate([], {
      queryParams: { tab: +this.route.snapshot.queryParams['tab'] + 1 },
    });
  }
}
