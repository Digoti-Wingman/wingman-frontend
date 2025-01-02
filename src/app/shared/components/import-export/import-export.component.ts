import { Component, Inject } from '@angular/core';
import { NZ_MODAL_DATA } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzUploadModule, NzUploadXHRArgs } from 'ng-zorro-antd/upload';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Subscription } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-import-export',
  template: `
    <div class="row">
      <div class="col-md-8">
        <button nz-button class="download-template-btn">
          Download Template
        </button>

        <nz-upload
          nzType="drag"
          [nzMultiple]="false"
          [nzCustomRequest]="handleUpload"
          (nzChange)="handleChange($event)"
          (nzFileListChange)="onFileListChange($event)"
          [nzShowUploadList]="false"
          class="d-block mt-3"
        >
          <p class="ant-upload-drag-icon">
            <span nz-icon nzType="inbox"></span>
          </p>
          <p class="ant-upload-text">Click or drag a CSV file to this area</p>
          <p class="ant-upload-hint"></p>
        </nz-upload>
      </div>
      <div class="col-md-4 bl-1"></div>
    </div>
  `,
  styles: [
    `
      button[nz-button].download-template-btn {
        padding: 8px 12px;
        background-color: #266149;
        border-radius: 4px;
        color: white;
        height: auto;
      }
    `,
  ],
  imports: [NzButtonModule, NzUploadModule, NzIconModule],
})
export class ImportExportComponent {
  constructor(@Inject(NZ_MODAL_DATA) public data: any) {}

  handleUpload = (item: NzUploadXHRArgs) => {
    return new Subscription();
  };

  onImport() {
    this.data?.onImport();
  }

  onExport() {
    this.data?.onExport();
  }

  onDownloadTemplate() {
    this.data?.onDownloadTemplate();
  }

  onClose() {
    this.data?.onClose();
  }

  selectedFile: File | null = null;
  handleChange(info: any) {
    console.log('handleChange', info);
    if (info?.file?.status === 'done') {
      this.selectedFile = info?.file?.originFileObj;
    }
  }

  onFileListChange(event: any) {
    if (event?.fileList?.length > 0) {
      this.selectedFile = event?.fileList[0]?.originFileObj;
    } else {
      this.selectedFile = null;
    }
  }
}
