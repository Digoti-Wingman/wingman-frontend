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
      <div
        class="mb-md-0 mb-4"
        [class]="data?.isExport ? 'col-md-8' : 'col-md-12'"
      >
        <div
          class="d-flex flex-wrap col-gap-16 justify-content-between align-items-center"
        >
          <p class="font-20 font-500 mb-2">Import</p>
          <button
            nz-button
            class="download-template-btn"
            (click)="onDownloadTemplate()"
          >
            Download Template
          </button>
        </div>

        <nz-upload
          nzType="drag"
          [nzMultiple]="false"
          [nzCustomRequest]="handleUpload"
          (nzChange)="handleChange($event)"
          [nzShowUploadList]="false"
          [nzAccept]="['.csv', '.xls', '.xlsx']"
          class="d-block mt-3 import-upload"
        >
          <p class="ant-upload-drag-icon">
            <span nz-icon nzType="inbox" style="color: #266149;"></span>
          </p>
          @if (!selectedFile) {
            <p class="ant-upload-text">
              Click or drag a CSV/Excel file to this area
            </p>
          } @else {
            <p class="ant-upload-text">
              {{ selectedFile.name }}
              <span
                nz-icon
                nzType="delete"
                class="text-danger ml-2"
                (click)="onClearFile(); $event.stopPropagation()"
              ></span>
            </p>
          }
          <p class="font-12 font-400 mt-3">
            <span class="font-500">Note</span>: Select a valid file to import
            data into the table, ensuring it matches the required format and
            structure.
          </p>
        </nz-upload>

        <div class="d-flex justify-content-center mt-3">
          <button
            nz-button
            class="import-export-btn px-5"
            [disabled]="!selectedFile"
            (click)="onImport()"
          >
            Save
          </button>
        </div>
      </div>
      @if (data?.isExport) {
        <div class="col-md-4 bl-md-1">
          <div class="bt-md-0 bt-1 pt-md-0 pt-3 h-100">
            <p class="font-20 font-500 mb-2">Export</p>
            <button
              nz-button
              class="import-export-btn px-5"
              (click)="onExport()"
            >
              Export Data
            </button>

            <p class="font-12 font-400 mt-3">
              <span class="font-500"> Note: </span>
              Download the file to export data from the table in the required
              format.
            </p>
          </div>
        </div>
      }
    </div>
  `,
  styles: [
    `
      button[nz-button].download-template-btn,
      button[nz-button].import-export-btn {
        padding: 8px 12px;
        border-radius: 4px;
        border: 1px solid #266149;
        height: auto;

        transition: border-color ease-in-out 0.4s;

        &:hover {
          border-color: #1a4031;
        }
      }

      button[nz-button].download-template-btn {
        background-color: white;
        color: #266149;

        transition:
          color ease-in-out 0.4s,
          background-color ease-in-out 0.4s;

        &:hover {
          color: #1a4031;
        }

        &:active,
        &:focus {
          background-color: rgba(38, 97, 73, 0.06);
        }

        &:disabled {
          border-color: #c1c1c1;
          color: #c1c1c1;
          cursor: not-allowed;
        }
      }

      button[nz-button].import-export-btn {
        background-color: #266149;
        color: white;

        transition: background-color ease-in-out 0.4s;

        &:hover {
          background-color: #1a4031;
        }

        &:active,
        &:focus {
          background-color: #0d1e17;
        }

        &:disabled {
          background-color: #c1c1c1;
          color: #4a4a4a;
          cursor: not-allowed;
          border-color: #c1c1c1;
        }
      }

      ::ng-deep.import-upload
        .ant-upload.ant-upload-drag:not(.ant-upload-disabled):hover {
        border-color: #1a4031;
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
    this.data?.onImport(this.selectedFile);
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
    if (info?.file) {
      this.selectedFile = info?.file?.originFileObj;
    }
  }

  onClearFile() {
    this.selectedFile = null;
  }
}
