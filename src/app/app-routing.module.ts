import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RoutePaths } from './shared/RoutePaths';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { authGuard } from './shared/guards/auth.guard';
import {routeGuard} from './shared/guards/route.guard';

const routePaths = new RoutePaths();
const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: routePaths.masters },
  {
    path: routePaths.authentication,
    loadChildren: () =>
      import('./authentication/authentication.module').then(
        (m) => m.AuthenticationModule,
      ),
    // canActivate: [authGuard],
  },
  {
    path: routePaths.dashboard,
    loadChildren: () =>
      import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
    canActivate: [authGuard],
  },
  {
    path: routePaths.masters,
    loadChildren: () =>
      import('./masters/masters.module').then((m) => m.MastersModule),
    canActivate: [authGuard, routeGuard],
    data: {
      module: 'master',
      path: routePaths.masters,
    }
  },
  {
    path: routePaths.clients,
    loadChildren: () =>
      import('./clients/clients.module').then((m) => m.ClientsModule),
    canActivate: [authGuard, routeGuard],
    data: {
      module: 'client',
      path: routePaths.clients,
    }
  },
  {
    path: routePaths.client_admin + "/:id",
    loadChildren: () =>
      import('./client-admin/client-admin.module').then((m) => m.ClientAdminModule),
    canActivate: [authGuard, routeGuard],
    data: {
      module: 'client_admin',
      path: routePaths.client_admin,
    }
  },
  {
    path: routePaths.teams,
    loadChildren: () => import('./team/team.module').then((m) => m.TeamModule),
    canActivate: [authGuard],
  },
  {
    path: routePaths.documents,
    loadChildren: () =>
      import('./documents/documents.module').then((m) => m.DocumentsModule),
    canActivate: [authGuard, routeGuard],
    data: {
      module: 'document',
      path: routePaths.documents,
    }
  },
  {
    path: routePaths.page_not_found,
    component: PageNotFoundComponent,
  },
  {
    path: '**',
    redirectTo: '/' + routePaths.page_not_found,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
