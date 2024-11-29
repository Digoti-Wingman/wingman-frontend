import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MastersService {
  private readonly http = inject(HttpClient);

  getApi(path: string, params: any = {}) {
    return this.http.get(path, { params: params });
  }
}
