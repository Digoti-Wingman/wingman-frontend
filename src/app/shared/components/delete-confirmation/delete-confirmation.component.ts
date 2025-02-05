import { Component, Inject } from '@angular/core';
import { NZ_MODAL_DATA } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';

@Component({
  selector: 'app-delete-confirmation',
  template: `
    <p class="font-14">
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
  styles: [``],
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
