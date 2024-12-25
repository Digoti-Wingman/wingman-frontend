import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);

  // Implement your authentication logic here
  if (!auth.getLoginStatus()) {
    auth.logout();
    return false;
  }

  return true;
};
