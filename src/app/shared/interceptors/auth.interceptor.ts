import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // const loginService = inject(LoginService);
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

  return next(clonedReq);
};
