import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RoutePaths } from './shared/RoutePaths';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { authGuard } from './shared/guards/auth.guard';
import {routeGuard} from './shared/guards/route.guard';

const globalRoutes = new RoutePaths();
const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: globalRoutes.masters },
  {
    path: globalRoutes.authentication,
    loadChildren: () =>
      import('./authentication/authentication.module').then(
        (m) => m.AuthenticationModule,
      ),
    // canActivate: [authGuard],
  },
  // {
  //   path: globalRoutes.dashboard,
  //   loadChildren: () =>
  //     import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
  //   canActivate: [authGuard],
  // },
  {
    path: globalRoutes.masters,
    loadChildren: () =>
      import('./masters/masters.module').then((m) => m.MastersModule),
    canActivate: [authGuard, routeGuard],
    data: {
      module: 'master',
      path: globalRoutes.masters,
    }
  },
  {
    path: globalRoutes.clients,
    loadChildren: () =>
      import('./clients/clients.module').then((m) => m.ClientsModule),
    canActivate: [authGuard, routeGuard],
    data: {
      module: 'client',
      path: globalRoutes.clients,
    }
  },
  {
    path: globalRoutes.client_admin,
    loadChildren: () =>
      import('./client-admin/client-admin.module').then((m) => m.ClientAdminModule),
    canActivate: [authGuard],
  },
  {
    path: globalRoutes.teams,
    loadChildren: () => import('./team/team.module').then((m) => m.TeamModule),
    canActivate: [authGuard, routeGuard],
    data: {
      module: 'internal_teams',
      path: globalRoutes.teams,
    }
  },
  {
    path: globalRoutes.documents,
    loadChildren: () =>
      import('./documents/documents.module').then((m) => m.DocumentsModule),
    canActivate: [authGuard, routeGuard],
    data: {
      module: 'document',
      path: globalRoutes.documents,
    }
  },
  {
    path: globalRoutes.page_not_found,
    component: PageNotFoundComponent,
  },
  {
    path: '**',
    redirectTo: '/' + globalRoutes.page_not_found,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
