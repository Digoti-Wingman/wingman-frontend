import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { baseUrl } from '../../../shared/global-variables';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  private http = inject(HttpClient);

  postLogin(data: any) {
    return this.http.post(`${baseUrl}api/auth/login/`, data);
  }
}
