import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { baseUrl } from '../../../shared/global-variables';

@Injectable({
  providedIn: 'root',
})
export class MastersService {
  private readonly http = inject(HttpClient);

  getApi(path: string, params: any = {}) {
    return this.http.get(`${baseUrl}${path}`, { params: params });
  }
}
