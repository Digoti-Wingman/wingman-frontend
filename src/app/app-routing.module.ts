import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RoutePaths } from './shared/RoutePaths';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { authGuard } from './shared/guards/auth.guard';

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
    canActivate: [authGuard],
  },
  {
    path: routePaths.clients,
    loadChildren: () =>
      import('./clients/clients.module').then((m) => m.ClientsModule),
    canActivate: [authGuard],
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
    canActivate: [authGuard],
    // data: {
    //
    // }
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
