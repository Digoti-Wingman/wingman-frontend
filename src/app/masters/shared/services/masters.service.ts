import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MastersApiPaths } from '../MastersAPIPaths';

@Injectable({
  providedIn: 'root',
})
export class MastersService {
  private readonly http = inject(HttpClient);
  private base_url = 'https://wingmanapi.cdzn.in/'
  r_api=new MastersApiPaths()
  getApi(path: string, params: any = {}) {
    return this.http.get(path, { params: params });
  }
  //industry module
  get_industry(params?: any){
   return this.http.get(`${this.base_url}${this.r_api.get_industry}`,{params:params})
  }
}
