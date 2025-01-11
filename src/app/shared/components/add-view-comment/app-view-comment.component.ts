import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { NgZorroAntdModule } from '../../../ng-zorro.module';
import { HttpService } from '../../services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { documentsApiPaths } from '../../../documents/shared/DocumentsApiPaths';

@Component({
  selector: 'add-view-comment',
  template: `
    <p class="text-secondary font-18 font-600">Comments</p>
    <div class="scrollable-comments mt-2">
      @for (comment of comments; track comment; let i = $index) {
        <div class="font-12 font-400 d-flex justify-content-between py-1">
          <span class="text-primary"> {{ comment?.username ?? '-' }} </span>
          <span class="text-primary">
            {{ (comment?.created_at | date: 'dd/MM/yyyy') ?? '-' }} |
            {{ (comment?.created_at | date: 'hh:mm A') ?? '-' }}
          </span>
        </div>
        <p class="font-16 font-400">{{ comment?.text }}</p>
      }
    </div>
    <textarea
      class="w-100"
      rows="3"
      [(ngModel)]="comment"
      placeholder="Write Comment"
    ></textarea>
    <div class="d-flex justify-content-end mt-3">
      <button
        nz-button
        class="form-primary-btn"
        [disabled]="comment.trim().length === 0"
        (click)="handleAddComment()"
      >
        Add Comment
      </button>
    </div>
  `,
  styles: [``],
  standalone: true,
  imports: [CommonModule, NgZorroAntdModule, ReactiveFormsModule, FormsModule],
})
export class AddViewCommentComponent {
  private readonly http = inject(HttpService);
  private readonly message = inject(NzMessageService);

  @Input('type') type: 'document' = 'document';
  @Input('documentId') documentId!: number;
  @Input('pageName') pageName: string | undefined;
  @Input('comments') comments: any[] = [];

  comment: string = '';

  handleAddComment() {
    if (this.comment.trim().length === 0) {
      this.message.error('Please enter a valid comment.');
      return;
    }

    const data: any = {
      document_detail: this.documentId,
      comment: this.comment,
      document_pages: this.pageName,
    };

    console.log(data);

    // this.http
    //   .postApi(
    //     `${documentsApiPaths.document}/${this.documentId}/${documentsApiPaths.comments}/`,
    //     data,
    //   )
    //   .subscribe({
    //     next: (res: any) => {
    //       this.message.success('Comment added successfully');
    //       this.comment = '';
    //     },
    //     error: (error: any) => {
    //       console.log(error);
    //       this.message.error(error?.error?.message ?? 'Something went wrong');
    //     },
    //   });
  }
}
