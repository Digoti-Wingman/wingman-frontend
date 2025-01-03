import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { ApiPaths } from '../ApiPaths';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private readonly http = inject(HttpClient);
  api = new ApiPaths();

  constructor() {}

  getApi(path: string, params: any = {}, responseType: any = 'json') {
    return this.http.get(`${this.api.base_url}${path}`, {
      params: params,
      responseType: responseType,
    });
  }

  postApi(path: string, formData: any = {}, params: any = {}) {
    return this.http.post(`${this.api.base_url}${path}`, formData, {
      params: params,
    });
  }

  putApi(path: string, formData: any = {}, params: any = {}) {
    return this.http.put(`${this.api.base_url}${path}`, formData, {
      params: params,
    });
  }

  patchApi(path: string, formData: any = {}, params: any = {}) {
    return this.http.patch(`${this.api.base_url}${path}`, formData, {
      params: params,
    });
  }

  deleteApi(path: string, params: any = {}) {
    return this.http.delete(`${this.api.base_url}${path}`, { params: params });
  }
}
