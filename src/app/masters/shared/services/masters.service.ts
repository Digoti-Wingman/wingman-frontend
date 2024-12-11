import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MastersApiPaths } from '../MastersAPIPaths';
import { baseUrl } from '../../../shared/global-variables';

@Injectable({
  providedIn: 'root',
})
export class MastersService {
  private readonly http = inject(HttpClient);
  private base_url = 'https://wingmanapi.cdzn.in/'
  r_api=new MastersApiPaths()
  getApi(path: string, params: any = {}) {
    return this.http.get(`${baseUrl}${path}`, { params: params });
  }
 
}
