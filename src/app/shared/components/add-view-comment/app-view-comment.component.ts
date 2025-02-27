import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { NgZorroAntdModule } from '../../../ng-zorro.module';
import { HttpService } from '../../services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { documentsApiPaths } from '../../../documents/shared/DocumentsApiPaths';

@Component({
  selector: 'add-view-comment',
  template: `
    <nz-spin [nzSpinning]="isSaving">
      <p class="text-secondary font-18 font-600">Activity Log</p>
      <div class="card-view comment-view">
        @for (comment of comments; track comment; let i = $index) {
          <div class="comment" [class]="i % 2 === 0 ? 'even' : 'odd'">
            <div
              class="font-12 font-400 d-flex justify-content-between"
              [class.mt-3]="i !== 0"
            >
              <span class="text-primary">
                {{ comment?.created_by?.username ?? '-' }}
              </span>
              <span class="text-primary">
                {{ (comment?.created_at | date: 'dd/MM/yyyy') ?? '-' }} |
                {{ (comment?.created_at | date: 'hh:mm a') ?? '-' }}
              </span>
            </div>
            <p class="font-14 font-400">{{ comment?.comment ?? '-' }}</p>
          </div>
        } @empty {
          <p class="font-14 font-500 text-be">No comments yet.</p>
        }
      </div>

      <p class="text-secondary font-18 font-600 mt-4">Comments</p>
      <textarea
        class="w-100 mt-2"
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
    </nz-spin>
  `,
  styles: [
    `
      .card-view {
        padding: 0.75rem 1rem;
        border: 1px solid #b5b5b5;
        border-radius: 12px;
        margin-block: 0.5rem 2rem;
      }

      .comment-view {
        max-height: 160px !important;
        overflow-y: auto;

        &::-webkit-scrollbar {
          width: 4px;
          border-radius: 2px;
          margin-block: 4px;
        }

        &::-webkit-scrollbar-track {
          background-color: transparent;
          margin-block: 4px;
        }

        &::-webkit-scrollbar-thumb {
          background-color: #aaaaaa;
          margin-block: 4px;
        }
      }

      .comment {
        position: relative;
        padding-left: 12px;

        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          height: 42%;
          width: 4px;
          border-radius: 2px;
          z-index: 2;
        }

        &.odd::before {
          background-color: #0b70bf;
        }

        &.even::before {
          background-color: #327e5f;
        }
      }
    `,
  ],
  standalone: true,
  imports: [CommonModule, NgZorroAntdModule, ReactiveFormsModule, FormsModule],
})
export class AddViewCommentComponent implements OnInit {
  private readonly http = inject(HttpService);
  private readonly message = inject(NzMessageService);

  @Input('type') type: 'document' = 'document';
  @Input('documentId') documentId!: number;
  @Input('pageName') pageName: string | undefined;
  // @Input('comments') comments: any[] = [];
  comments: any[] = [];

  comment: string = '';

  ngOnInit() {
    this.getComments();
  }

  isLoading: boolean = false;
  isSaving: boolean = false;
  getComments() {
    this.isLoading = true;
    this.http
      .getApi(
        `${documentsApiPaths.document}/${this.documentId}/comments/list/`,
        { document_pages: this.pageName },
      )
      .subscribe({
        next: (res: any) => {
          this.comments = res?.data ?? res;
          this.isLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isLoading = false;
        },
      });
  }

  handleAddComment() {
    if (this.comment.trim().length === 0) {
      this.message.error('Please enter a valid comment.');
      return;
    }

    this.isSaving = true;

    const data: any = {
      document_detail: this.documentId,
      comment: this.comment,
      document_pages: this.pageName,
    };

    // console.log(data);

    this.http
      .postApi(
        `${documentsApiPaths.document}/${this.documentId}/${documentsApiPaths.comments}/`,
        data,
      )
      .subscribe({
        next: (res: any) => {
          this.message.success('Comment added successfully');
          this.comment = '';
          this.getComments();
          this.isSaving = false;
        },
        error: (error: any) => {
          console.log(error);
          this.message.error(error?.error?.message ?? 'Something went wrong');
          this.isSaving = false;
        },
      });
  }
}
