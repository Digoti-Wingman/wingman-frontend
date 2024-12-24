import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { RoutePaths } from '../RoutePaths';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const route_path = new RoutePaths();
  // Implement your authentication logic here
  if (!localStorage.getItem('wingman_token')) {
    router.navigate(['/', route_path.authentication, 'login']);
    return false;
  }

  return true;
};
