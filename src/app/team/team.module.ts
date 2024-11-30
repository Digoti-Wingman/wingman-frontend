import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { TeamComponent } from './team.component';
import { RoutePaths } from '../shared/RoutePaths';

const globalRoutes = new RoutePaths();

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: TeamComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
  },
  {
    path: '**',
    redirectTo: `/${globalRoutes.teams}`,
  },
];

@NgModule({
  declarations: [TeamComponent],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class TeamModule {}
