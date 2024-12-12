import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  // console.log('intercepted');
  if (
    req.url.includes('/login') ||
    req.url.includes('/signup') ||
    req.url.includes('/forgot_password') ||
    req.url.includes('/forgot_password') ||
    req.url.includes('maps.googleapis.com')
  ) {
    return next(req);
  }

  const authToken = localStorage.getItem('wingman_token');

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
    router.navigate(['/', 'authentication', 'login']);
  }
};
