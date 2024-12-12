import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RoutePaths } from './shared/RoutePaths';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';

const route_path = new RoutePaths();
const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: route_path.dashboard },
  {
    path: route_path.authentication,
    loadChildren: () =>
      import('./authentication/authentication.module').then(
        (m) => m.AuthenticationModule,
      ),
  },
  {
    path: route_path.dashboard,
    loadChildren: () =>
      import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
  },
  {
    path: route_path.masters,
    loadChildren: () =>
      import('./masters/masters.module').then((m) => m.MastersModule),
  },
  {
    path: route_path.clients,
    loadChildren: () =>
      import('./clients/clients.module').then((m) => m.ClientsModule),
  },
  {
    path: route_path.teams,
    loadChildren: () => import('./team/team.module').then((m) => m.TeamModule),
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
