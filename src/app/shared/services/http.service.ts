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
    return this.http.get(`${this.api.baseUrl}${path}`, {
      params: params,
      responseType: responseType,
    });
  }

  getApiWithResponse(path: string, params: any = {}, responseType: any = 'json') {
    return this.http.get(`${this.api.baseUrl}${path}`, {
      params: params,
      observe: 'response',
      responseType: responseType,
    });
  }

  postApi(path: string, formData: any = {}, params: any = {}) {
    return this.http.post(`${this.api.baseUrl}${path}`, formData, {
      params: params,
    });
  }

  putApi(path: string, formData: any = {}, params: any = {}) {
    return this.http.put(`${this.api.baseUrl}${path}`, formData, {
      params: params,
    });
  }

  patchApi(path: string, formData: any = {}, params: any = {}) {
    return this.http.patch(`${this.api.baseUrl}${path}`, formData, {
      params: params,
    });
  }

  deleteApi(path: string, params: any = {}) {
    return this.http.delete(`${this.api.baseUrl}${path}`, { params: params });
  }

  generatePPT(payload: any) {
    return this.http.post(`${this.api.generatePPT}`, payload, {
      responseType: 'blob',
      headers: {
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIyMDI0LzExLzAxIiwibmFtZSI6IkdyZWFvbiBBSSBWZW50dXJlcyIsImlhdCI6MTUxNjIzOTAyMn0.WD_RKbYNBRGV_873fMOngpmX5Fs63I6yjyRyulEIfKk'
      }
    });
  }
}
