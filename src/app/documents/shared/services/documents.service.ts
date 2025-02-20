import { inject, Injectable } from '@angular/core';
import { HttpService } from '../../../shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { documentsApiPaths } from '../DocumentsApiPaths';
import { GlobalService } from '../../../shared/services/global.service';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class DocumentsService {
  message = inject(NzMessageService);
  http = inject(HttpService);
  gs = inject(GlobalService);

  isLoading: boolean = false;
  isEdit: boolean = false;
  isView: boolean = false;
  editViewId: number | undefined = undefined;
  isClientEdit: boolean = false;
  isClientView: boolean = false;
  clientAdminId: number | undefined = undefined;
  documentDetails: any;
  documentSubject = new BehaviorSubject<any>(undefined);

  getDocumentDetails(id: number, isClientAdmin: boolean = false) {
    this.isLoading = true;
    this.http.getApi(`${documentsApiPaths.documentDetails}/${id}/`).subscribe({
      next: (res: any) => {
        this.documentDetails = res?.data;
        this.gs.breadcrumbs[!isClientAdmin ? 1 : 2].title = res?.data?.document_name;
        this.updateDetails(res?.data);
        this.isLoading = false;
      },
      error: (error: any) => {
        console.log(error);
        this.message.error(error?.error?.message ?? 'Something went wrong.');
        this.isLoading = false;
      },
    });
  }

  updateDetails(data: any) {
    this.documentSubject.next(data);
  }
}
