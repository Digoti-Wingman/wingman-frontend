import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { ApiPaths } from '../../../shared/ApiPaths';
import { AuthenticationAPIPaths } from '../AuthenticationAPIPaths';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  http = inject(HttpClient)
  api = inject(ApiPaths)
  r_api = inject(AuthenticationAPIPaths)
  constructor() { }

  postRegisterUser(formData?: any) {
    return this.http.post(`${this.api.base_url}${this.r_api.post_register_user}`, formData)
  }
}
