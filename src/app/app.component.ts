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
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  protected readonly router = inject(Router);
  private readonly titleService = inject(Title);
  protected readonly globalService = inject(GlobalService);
  protected readonly auth = inject(AuthService);

  isCollapsed = false;
  title = 'Admin: Wingman';

  // Define route paths
  private readonly routePath = new RoutePaths();

  // Side navigation structure
  sideNav: SideNavItem[] = [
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
    },
    {
      icon: 'clients.svg',
      title: 'Clients',
      routerLink: this.routePath.clients,
      submenu: [],
    },
    {
      icon: 'team.svg',
      title: 'Internal Teams',
      routerLink: this.routePath.teams,
      submenu: [],
    },
    {
      icon: 'documents.svg',
      title: 'Documents',
      routerLink: this.routePath.documents,
      submenu: [],
    },
    // {
    //   icon: 'globe.svg',
    //   title: 'Change Language',
    //   routerLink: this.routePath.change_language,
    //   submenu: [],
    // },
  ];

  ngOnInit() {
    this.titleService.setTitle(this.title);
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.globalService.isAuthPage = this.checkAuthenticationPage(event);
        if (!this.globalService.isAuthPage) {
          this.globalService.verifyUser();
        } else {
          this.globalService.userDetails = null;
        }
        // console.log(event);
      }
    });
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
  }
}
