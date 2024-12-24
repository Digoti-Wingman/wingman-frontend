import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RoutePaths } from './shared/RoutePaths';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { authGuard } from './shared/guards/auth.guard';

const route_path = new RoutePaths();
const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: route_path.dashboard },
  {
    path: route_path.authentication,
    loadChildren: () =>
      import('./authentication/authentication.module').then(
        (m) => m.AuthenticationModule,
      ),
    // canActivate: [authGuard],
  },
  {
    path: route_path.dashboard,
    loadChildren: () =>
      import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
    canActivate: [authGuard],
  },
  {
    path: route_path.masters,
    loadChildren: () =>
      import('./masters/masters.module').then((m) => m.MastersModule),
    canActivate: [authGuard],
  },
  {
    path: route_path.clients,
    loadChildren: () =>
      import('./clients/clients.module').then((m) => m.ClientsModule),
    canActivate: [authGuard],
  },
  {
    path: route_path.teams,
    loadChildren: () => import('./team/team.module').then((m) => m.TeamModule),
    canActivate: [authGuard],
  },
  {
    path: route_path.page_not_found,
    component: PageNotFoundComponent,
  },
  {
    path: '**',
    redirectTo: '/' + route_path.page_not_found,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
