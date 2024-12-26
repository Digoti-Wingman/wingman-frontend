import { Component, Inject, Input } from '@angular/core';
import { NZ_MODAL_DATA } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';

@Component({
  selector: 'app-delete-confirmation',
  template: `
    <p class="delete-confirmation__content__message">
      Are you sure you want to delete this {{ data.title }}?
    </p>
    <div class="d-flex justify-content-end mt-4">
      <button nz-button class="cancel-btn mr-2" (click)="cancel()">
        Cancel
      </button>
      <button nz-button class="delete-btn" (click)="confirm()">Delete</button>
    </div>
  `,
  standalone: true,
  imports: [NzButtonModule],
  styles: [
    `
      button[nz-button].cancel-btn,
      button[nz-button].delete-btn {
        height: auto;
        padding: 4px 12px;
        border-radius: 10rem;
        box-sizing: border-box;
        border: 1px solid #327e5f;
      }

      button[nz-button].cancel-btn {
        color: #327e5f;
        background-color: #fff;
      }

      button[nz-button].delete-btn {
        color: #fff;
        background-color: #327e5f;
      }
    `,
  ],
})
export class DeleteConfirmationComponent {
  constructor(@Inject(NZ_MODAL_DATA) public data: any) {}

  cancel() {
    this.data?.onCancel();
  }

  confirm() {
    this.data?.onConfirm();
  }
}
