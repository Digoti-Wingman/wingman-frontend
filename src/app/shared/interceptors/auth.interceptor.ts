import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationAPIPaths } from '../../authentication/shared/AuthenticationAPIPaths';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  const authApiPath = new AuthenticationAPIPaths();

  if (
    req.url.includes(authApiPath.post_register_user) ||
    req.url.includes(authApiPath.post_login)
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
