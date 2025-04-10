import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { authenticationApiPaths } from '../../authentication/shared/AuthenticationAPIPaths';
import { AuthService } from '../services/auth.service';
import {ApiPaths} from '../ApiPaths';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  const apiPaths = new ApiPaths();

  if (
    req.url.includes(authenticationApiPaths.post_register_user) ||
    req.url.includes(authenticationApiPaths.post_login) ||
    req.url.includes(authenticationApiPaths.reset_password) ||
    req.url.includes(authenticationApiPaths.resend_otp) ||
    req.url.includes(authenticationApiPaths.password_verify) ||
    req.url.includes(apiPaths.generatePPT)
  ) {
    return next(req);
  }

  const authToken = auth.getAuthToken();

  // Clone the request to add the access token in the Authorization header
  const clonedReq = req.clone({
    headers: req.headers.set('Authorization', `Bearer ${authToken}`),
  });

  return next(clonedReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // If the access token is expired
      if (error.status === 401) {
        handle401Error();
      }
      return throwError(error);
    }),
  );

  function handle401Error() {
    auth.logout('Session expired. Please login again.');
  }
};
