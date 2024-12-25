import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { RoutePaths } from '../RoutePaths';
import { AuthenticationRoutePaths } from '../../authentication/shared/AuthenticationRoutePaths';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly router = inject(Router);
  private readonly message = inject(NzMessageService);

  private readonly globalRoutePath = new RoutePaths();
  private readonly authRoutePath = new AuthenticationRoutePaths();

  getLoginStatus() {
    return !!localStorage.getItem('wingman_token');
  }

  getAuthToken() {
    return localStorage.getItem('wingman_token');
  }

  setAuthToken(token: string) {
    localStorage.setItem('wingman_token', token);
  }

  // Login function
  login(token: string) {
    this.setAuthToken(token);

    this.message.success('Login successful');

    this.router.navigate([
      '/',
      this.globalRoutePath.masters,
      this.globalRoutePath.industry,
    ]);
  }

  // Logout function
  logout(message?: string) {
    if (message) {
      this.message.success(message);
    }

    localStorage.removeItem('wingman_token');
    this.router.navigate([
      '/',
      this.globalRoutePath.authentication,
      this.authRoutePath.login,
    ]);
  }

  // Failed login function
  failedLogin(message: string) {
    this.message.error(message);
  }
}
