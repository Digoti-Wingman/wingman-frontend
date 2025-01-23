import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiPaths } from '../../../shared/ApiPaths';
import { AuthenticationAPIPaths } from '../AuthenticationAPIPaths';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  http = inject(HttpClient);
  api = new ApiPaths();
  r_api = new AuthenticationAPIPaths();
  constructor() {}

  postRegisterUser(formData?: any) {
    return this.http.post(
      `${this.api.baseUrl}${this.r_api.post_register_user}`,
      formData,
    );
  }

  postLogin(data: any) {
    return this.http.post(`${this.api.baseUrl}${this.r_api.post_login}`, data);
  }
}
