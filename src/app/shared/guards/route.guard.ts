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
    if (userDetails?.access_modules?.[moduleName] === false) {
      if (
        userDetails?.user?.toLowerCase() === 'superuser' ||
        userDetails?.user?.toLowerCase() === 'superuserinternalteam'
      ) {
        router.navigate(['/', globalRoutes.masters, globalRoutes.industry]);
      } else if (
        userDetails?.user?.toLowerCase() === 'clientadmin' ||
        userDetails?.user?.toLowerCase() === 'clientinternalteam'
      ) {
        router.navigate([
          '/' + globalRoutes.client_admin + '/' + globalRoutes.users,
        ]);
      } else {
        router.navigate(['/', globalRoutes.documents]);
      }
      return false;
    } else {
      // console.log(moduleName, userDetails?.user?.toLowerCase(), route.url[0].path);
      if (
        moduleName === 'document' &&
        (
          userDetails?.user?.toLowerCase() === 'clientadmin' ||
          userDetails?.user?.toLowerCase() === 'clientinternalteam'
        ) &&
        route?.data['path'] !==
          '/' + globalRoutes.client_admin + '/' + globalRoutes.documents
      ) {
        router.navigate([
          '/' + globalRoutes.client_admin + '/' + globalRoutes.documents,
        ]);
        return false;
      }
      if (
        moduleName === 'teams' &&
        userDetails?.user?.toLowerCase() === 'clientadmin' &&
        route?.data['path'] !==
          '/' + globalRoutes.client_admin + '/' + globalRoutes.users
      ) {
        router.navigate([
          '/' + globalRoutes.client_admin + '/' + globalRoutes.users,
        ]);
        return false;
      }
      if (
        moduleName === 'document' &&
        userDetails?.user?.toLowerCase() === 'user' &&
        route?.data['path'] !== globalRoutes.documents
      ) {
        router.navigate(['/', globalRoutes.documents]);
        return false;
      }
      return true;
    }
  } else {
    return true;
  }
};
