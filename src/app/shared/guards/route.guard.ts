import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { GlobalService } from '../services/global.service';
import { RoutePaths } from '../RoutePaths';
// import {catchError, first, map} from 'rxjs';

export const routeGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const gs = inject(GlobalService);

  const globalRoutes = new RoutePaths();

  const moduleName = route?.data['module'];
  // console.log(moduleName);

  if (!moduleName) {
    return true;
  }

  const userDetails = JSON.parse(<string>localStorage?.getItem('userDetails'));
  if (userDetails) {
    if (userDetails?.access_modules?.[moduleName]) {
      return true;
    } else {
      if (userDetails?.access_modules?.[moduleName] === false) {
        if (userDetails?.user?.toLowerCase() === 'superuser') {
          router.navigate(['/', globalRoutes.masters, globalRoutes.industry]);
        } else if (userDetails?.user?.toLowerCase() === 'clientadmin') {
          router.navigate(['/' + globalRoutes.client_admin + '/' + globalRoutes.users]);
        } else {
          router.navigate(['/', globalRoutes.documents]);
        }
        return false;
      } else {
        return true;
      }
    }
  } else {
    return true;
  }
};
