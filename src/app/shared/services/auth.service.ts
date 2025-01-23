import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { RoutePaths } from '../RoutePaths';
import { AuthenticationRoutePaths } from '../../authentication/shared/AuthenticationRoutePaths';
import { GlobalService } from './global.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly router = inject(Router);
  private readonly message = inject(NzMessageService);

  private readonly gs = inject(GlobalService);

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
    this.gs.verifyUser().subscribe({
      next: (response: any) => {
        localStorage.setItem('userDetails', JSON.stringify(response));
        this.router.navigate([
          '/',
          this.globalRoutePath.masters,
          this.globalRoutePath.industry,
        ]);
      },
      error: (err: any) => {
        console.log(err);
        this.message.error(
          err?.error?.message ?? 'Something went wrong while verifying user',
        );
      },
    });
  }

  // Logout function
  logout(message?: string) {
    if (message) {
      this.message.success(message);
    }

    localStorage.removeItem('wingman_token');
    localStorage.removeItem('userDetails');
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
