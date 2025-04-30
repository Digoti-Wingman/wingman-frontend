import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../../../shared/services/global.service';
import { HttpService } from '../../../shared/services/http.service';
import { DocumentsService } from '../../shared/services/documents.service';
import { documentsApiPaths } from '../../shared/DocumentsApiPaths';
import { RoutePaths } from '../../../shared/RoutePaths';
import { documentRoutePaths } from '../../shared/DocumentRoutePaths';
import { clientAdminRoutePaths } from '../../../client-admin/shared/ClientAdminRoutePaths';

@Component({
  selector: 'app-value-drivers',
  templateUrl: './value-drivers.component.html',
  styleUrl: './value-drivers.component.scss',
})
export class ValueDriversComponent implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  message = inject(NzMessageService);

  gs = inject(GlobalService);
  http = inject(HttpService);
  documentService = inject(DocumentsService);
  globalRoutes = new RoutePaths();

  documentId!: number;
  clientAdminId!: number;
  isClientAdmin = false;

  ngOnInit() {
    this.route.params.subscribe((route: any) => {
      if (
        this.router.url.includes(clientAdminRoutePaths.editDocument) ||
        this.router.url.includes(clientAdminRoutePaths.viewDocument)
      ) {
        this.documentId = +route['document-id'];
        this.clientAdminId = +route['id'];
        this.isClientAdmin = true;
      } else {
        this.documentId = +route['id'];
      }
      this.getDocumentValueDrivers();
    });
  }

  valueDriverTabIndex: number = 0;
  valueDrivers: any;
  displayValueDrivers: any;
  filterValueDriverSearch: string = '';
  filterValueDriverIndustry: any;
  filterValueDriverGeography: any;

  isAnnual: boolean = false;

  isView: boolean = false;
  isLoading: boolean = false;
  isSaving: boolean = false;
  getDocumentValueDrivers() {
    this.isLoading = true;
    this.http
      .getApi(`${documentsApiPaths.documentValueDrivers}/${this.documentId}/`)
      .subscribe({
        next: (res: any) => {
          this.valueDrivers = res?.data?.value_driver_analysis;

          this.onFilterValueDrivers();
          this.isLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isLoading = false;
        },
      });
  }

  onFilterValueDrivers() {
    let filteredData = JSON.parse(JSON.stringify(this.valueDrivers));

    filteredData = filteredData?.filter(
      (data: any) => data?.categories?.length > 0,
    );

    filteredData?.forEach((data: any) => {
      data?.categories?.forEach((item: any) => {
        item.client_value_driver_category_master.displayComponents =
          item.client_value_driver_category_master.components;
      });

      data.categories = data?.categories?.filter(
        (item: any) =>
          item?.client_value_driver_category_master?.components?.length > 0,
      );
    });

    this.displayValueDrivers = filteredData;
  }

  searchValueDriver(productIndex: number, categoryIndex: number, text: string) {
    let category =
      this.displayValueDrivers[productIndex]?.categories[categoryIndex];

    let components =
      category?.client_value_driver_category_master?.components?.filter(
        (component: any) =>
          component?.name
            ?.toString()
            ?.toLowerCase()
            ?.includes(text?.toLowerCase()),
      );

    this.displayValueDrivers[productIndex].categories[
      categoryIndex
    ].client_value_driver_category_master.displayComponents = components;
  }

  checkSelection(
    productIndex: number,
    categoryIndex: number,
    componentIndex: number,
  ) {
    if (
      this.displayValueDrivers[productIndex].categories[categoryIndex]
        .client_value_driver_category_master.components[componentIndex]
        ?.data_in_document
    ) {
      return true;
    }
    return false;
  }

  postSaveValueDriverComponent(
    productIndex: number,
    categoryIndex: number,
    componentIndex: number,
    status: boolean,
  ) {
    this.isSaving = true;
    const component =
      this.displayValueDrivers[productIndex]?.categories[categoryIndex]
        ?.client_value_driver_category_master?.components[componentIndex];

    let productId: any;
    let cvdcmId: any;

    if (this.displayValueDrivers[productIndex]?.product_name === 'all_products') {
      productId = component?.product_id;
      cvdcmId = component?.cvdcm_id;
    }

    const data: any = {
      is_selected: status,
    };

    if (component?.cvdcmc_id) {
      data.product_id =
        productId ??
        this.displayValueDrivers[productIndex]?.categories[
          categoryIndex
        ]?.client_value_driver_category_master?.product?.product_id;
      data.cvdcm_id =
        cvdcmId ??
        this.displayValueDrivers[productIndex]?.categories[
          categoryIndex
        ]?.client_value_driver_category_master?.cvdcm_id;
      data.cvdcmc_id = [component?.cvdcmc_id];
    } else {
      data.dvdcc_id = [component?.dvdcc_id];
    }

    this.http
      .postApi(
        `${documentsApiPaths.documentValueDriversMapping}/${this.documentId}/`,
        data,
      )
      .subscribe({
        next: (res: any) => {
          this.getDocumentValueDrivers();
          this.documentService.getDocumentDetails(this.documentId, this.documentService.isClientView);
          this.isSaving = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isSaving = false;
        },
      });
  }

  onViewClientComponent(
    productIndex: number,
    categoryIndex: number,
    componentIndex: number,
  ) {
    const componentId =
      this.displayValueDrivers[productIndex]?.categories[categoryIndex]
        ?.client_value_driver_category_master?.components[componentIndex]
        ?.data_in_document?.[0]?.id ?? this.displayValueDrivers[productIndex]?.categories[categoryIndex]
        ?.client_value_driver_category_master?.components[componentIndex]
        ?.id;

    if (this.isClientAdmin) {
      this.router.navigate([
        '/' +
          this.globalRoutes.client_admin +
          '/' +
          this.globalRoutes.documents +
          '/' +
          (
            this.documentService.isView
              ? clientAdminRoutePaths.viewDocument
              : clientAdminRoutePaths.editDocument
          ) +
          '/' +
          this.documentId +
          '/' +
          clientAdminRoutePaths.viewComponent +
          '/' +
          componentId,
      ]);
    } else {
      this.router.navigate([
        '/',
        this.globalRoutes.documents,
        (
          this.documentService.isView
            ? documentRoutePaths.viewDocument
            : documentRoutePaths.editDocument
        ),
        this.documentId,
        documentRoutePaths.viewComponent,
        componentId,
      ]);
    }
  }

  checkAllSelection(productIndex: number, categoryIndex: number) {
    return this.displayValueDrivers[productIndex]?.categories[
      categoryIndex
    ]?.client_value_driver_category_master?.components?.every(
      (component: any) => {
        if (component?.data_in_document) {
          return true;
        }
        return false;
      },
    );
  }

  postSaveAllComponents(
    productIndex: number,
    categoryIndex: number,
    status: boolean,
  ) {
    this.isSaving = true;
    const clientIds: any[] = [];
    const documentIds: any[] = [];
    this.displayValueDrivers[productIndex]?.categories[
      categoryIndex
    ]?.client_value_driver_category_master?.components?.forEach(
      (component: any) => {
        if (component.cvdcmc_id) {
          clientIds?.push(component.cvdcmc_id);
        } else {
          documentIds?.push(component.dvdcc_id);
        }
      },
    );

    const data: any = {
      product_id:
        this.displayValueDrivers[productIndex]?.categories[categoryIndex]
          ?.client_value_driver_category_master?.product?.product_id,
      cvdcm_id:
        this.displayValueDrivers[productIndex]?.categories[categoryIndex]
          ?.client_value_driver_category_master?.cvdcm_id,
      cvdcmc_id: clientIds,
      dvdcc_id: documentIds,
      is_selected: status,
    };

    this.http
      .postApi(
        `${documentsApiPaths.documentValueDriversMapping}/${this.documentId}/`,
        data,
      )
      .subscribe({
        next: (res: any) => {
          this.getDocumentValueDrivers();
          this.documentService.getDocumentDetails(this.documentId, this.documentService.isClientView);
          this.isSaving = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isSaving = false;
        },
      });
  }

  onClickAddValueDriver(productIndex: number, categoryIndex: number) {
    const categoryId =
      this.displayValueDrivers[productIndex]?.categories[categoryIndex]
        ?.client_value_driver_category_master?.dvdc_id;

    if (this.isClientAdmin) {
      this.router.navigate([
        '/' +
          this.globalRoutes.client_admin +
          '/' +
          this.globalRoutes.documents +
          '/' +
          clientAdminRoutePaths.editDocument +
          '/' +
          this.documentId +
          '/' +
          categoryId +
          '/' +
          clientAdminRoutePaths.addComponent,
      ]);
    } else {
      this.router.navigate([
        '/',
        this.globalRoutes.documents,
        documentRoutePaths.editDocument,
        this.documentId,
        categoryId,
        documentRoutePaths.addComponent,
      ]);
    }
  }

  onProceed() {
    this.router.navigate([], {
      queryParams: { tab: +this.route.snapshot.queryParams['tab'] + 1 },
    });
  }
}
