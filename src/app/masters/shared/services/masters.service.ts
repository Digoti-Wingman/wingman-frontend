import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MastersApiPaths } from '../MastersAPIPaths';
import { ApiPaths } from '../../../shared/ApiPaths';

@Injectable({
  providedIn: 'root',
})
export class MastersService {
  private readonly http = inject(HttpClient);
  api = new ApiPaths()
  r_api = new MastersApiPaths();
  getApi(path: string, params: any = {}) {
    return this.http.get(`${this.api.base_url}${path}`, { params: params });
  }

  postApi(path: string, data: any = {}, params: any = {}) {
    return this.http.post(`${this.api.base_url}${path}`, data, { params: params });
  }

  putApi(path: string, data: any = {}, params: any = {}) {
    return this.http.put(`${this.api.base_url}${path}`, data, { params: params });
  }

  patchApi(path: string, data: any = {}, params: any = {}) {
    return this.http.patch(`${this.api.base_url}${path}`, data, { params: params });
  }

  deleteApi(path: string, params: any = {}) {
    return this.http.delete(`${this.api.base_url}${path}`, { params: params });
  }
}
