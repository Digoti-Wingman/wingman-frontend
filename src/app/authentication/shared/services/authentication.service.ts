import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiPaths } from '../../../shared/ApiPaths';
import { authenticationApiPaths } from '../AuthenticationAPIPaths';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  http = inject(HttpClient);
  api = new ApiPaths();
  constructor() {}

  postRegisterUser(formData?: any) {
    return this.http.post(
      `${this.api.baseUrl}${authenticationApiPaths.post_register_user}`,
      formData,
    );
  }

  postLogin(data: any) {
    return this.http.post(`${this.api.baseUrl}${authenticationApiPaths.post_login}`, data);
  }
}
