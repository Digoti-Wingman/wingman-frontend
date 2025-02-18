import { Component, inject, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { RoutePaths } from './shared/RoutePaths';
import { GlobalService } from './shared/services/global.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AuthService } from './shared/services/auth.service';

interface SideNavItem {
  icon: string;
  title: string;
  routerLink: string;
  submenu: SideNavItem[];
  accessName?: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  protected readonly router = inject(Router);
  private readonly titleService = inject(Title);
  protected readonly message = inject(NzMessageService);

  protected readonly gs = inject(GlobalService);
  protected readonly auth = inject(AuthService);

  isCollapsed = false;
  title = 'Admin: Wingman';

  // Define route paths
  private readonly routePath = new RoutePaths();

  // Side navigation structure
  sideNav: SideNavItem[] = [];

  ngOnInit() {
    this.sideNav = this.getMenuItems();
    this.titleService.setTitle(this.title);
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.gs.isAuthPage = this.checkAuthenticationPage(event);
        if (!this.gs.isAuthPage) {
          this.gs.verifyUser().subscribe({
            next: (response: any) => {
              this.gs.userDetails = response;
              localStorage.setItem('userDetails', JSON.stringify(response));

              if (response.user === 'clientadmin' || response.user === 'clientinternalteam' ) {
                const documentIndex = this.sideNav.findIndex(
                  (item: SideNavItem) =>
                    item.routerLink === this.routePath.documents,
                );
                if (documentIndex !== -1)
                  this.sideNav[documentIndex].routerLink =
                    `${this.routePath.client_admin}/${this.routePath.documents}`;

                const teamsIndex = this.sideNav.findIndex(
                  (item: SideNavItem) =>
                    item.routerLink === this.routePath.teams,
                );
                if (teamsIndex !== -1) {
                  this.sideNav[teamsIndex].routerLink =
                    `${this.routePath.client_admin}/${this.routePath.teams}`;

                  this.sideNav[teamsIndex].title = 'Team';
                }
              }
            },
            error: (err: any) => {
              console.log(err);
              this.message.error(
                err?.error?.message ??
                  'Something went wrong while verifying user',
              );
            },
          });
        } else {
          this.gs.userDetails = null;
        }
      }
    });
  }

  getMenuItems(): SideNavItem[] {
    return [
      // {
      //   icon: 'dashboard.svg',
      //   title: 'Dashboard',
      //   routerLink: this.routePath.dashboard,
      //   submenu: [],
      // },
      {
        icon: 'masters.svg',
        title: 'Master',
        routerLink: this.routePath.masters,
        submenu: this.getMasterSubmenu(),
        accessName: 'master',
      },
      {
        icon: 'clients.svg',
        title: 'Clients',
        routerLink: this.routePath.clients,
        submenu: [],
        accessName: 'client',
      },
      {
        icon: 'users.svg',
        title: 'Users',
        routerLink: `${this.routePath.client_admin}/${this.routePath.users}`,
        submenu: [],
        accessName: 'user',
      },
      {
        icon: 'documents.svg',
        title: 'Documents',
        routerLink: this.routePath.documents,
        submenu: [],
        accessName: 'document',
      },
      {
        icon: 'team.svg',
        title: 'Internal Teams',
        routerLink: this.routePath.teams,
        submenu: [],
        accessName: 'internal_teams',
      },
      // {
      //   icon: 'globe.svg',
      //   title: 'Change Language',
      //   routerLink: this.routePath.change_language,
      //   submenu: [],
      // },
    ];
  }

  // Helper method to generate the submenu for "Master"
  private getMasterSubmenu(): SideNavItem[] {
    return [
      {
        icon: '',
        title: 'Industry',
        routerLink: `${this.routePath.masters}/${this.routePath.industry}`,
        submenu: [],
      },
      {
        icon: '',
        title: 'Product',
        routerLink: `${this.routePath.masters}/${this.routePath.product}`,
        submenu: [],
      },
      {
        icon: '',
        title: 'Focus Geography',
        routerLink: `${this.routePath.masters}/${this.routePath.focus_geography}`,
        submenu: [],
      },
      {
        icon: '',
        title: 'Input Assumptions',
        routerLink: `${this.routePath.masters}/${this.routePath.input_assumptions}`,
        submenu: [],
      },
      {
        icon: '',
        title: 'Value Driver Category',
        routerLink: `${this.routePath.masters}/${this.routePath.value_driver_category}`,
        submenu: [],
      },
    ];
  }

  // Helper method to check authentication
  private checkAuthenticationPage(event: NavigationEnd): boolean {
    const { url, urlAfterRedirects } = event;
    return (
      url.includes('/authentication') ||
      urlAfterRedirects.includes('/authentication')
    );
  }

  onLogout() {
    this.auth.logout('Logged out successfully');
    this.sideNav = this.getMenuItems();
    // window.location.reload();
  }
}
