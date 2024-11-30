import { Component, inject, OnInit } from '@angular/core';
import { RoutePaths } from './shared/RoutePaths';
import { Router, NavigationEnd } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  protected readonly router = inject(Router);
  private readonly titleService = inject(Title);

  isCollapsed = false;

  route_path = new RoutePaths();

  side_nav: any = [
    {
      icon: 'dashboard.svg',
      title: 'Dashboard',
      routerLink: this.route_path?.dashboard,
      submenu: [],
    },
    {
      icon: 'masters.svg',
      title: 'Master',
      routerLink: this.route_path?.masters,
      submenu: [
        {
          icon: '',
          title: 'Industry',
          routerLink:
            this.route_path?.masters + '/' + this.route_path?.industry,
          submenu: [],
        },
        {
          icon: '',
          title: 'Product',
          routerLink: this.route_path?.masters + '/' + this.route_path?.product,
          submenu: [],
        },
        {
          icon: '',
          title: 'Focus Geography',
          routerLink:
            this.route_path?.masters + '/' + this.route_path?.focus_geography,
          submenu: [],
        },
        {
          icon: '',
          title: 'Input Assumptions',
          routerLink:
            this.route_path?.masters + '/' + this.route_path?.input_assumptions,
          submenu: [],
        },
        {
          icon: '',
          title: 'Value Driver Category',
          routerLink:
            this.route_path?.masters +
            '/' +
            this.route_path?.value_driver_category,
          submenu: [],
        },
      ],
    },
    {
      icon: 'team.svg',
      title: 'Teams',
      routerLink: this.route_path?.teams,
      submenu: [],
    },
    {
      icon: 'globe.svg',
      title: 'Change Language',
      routerLink: this.route_path?.change_language,
      submenu: [],
    },
  ];

  is_auth: boolean = true;
  title: string = 'Admin: Wingman';

  // constructor(protected router: Router) {}

  ngOnInit() {
    this.titleService.setTitle(this.title);
    this.router.events.subscribe({
      next: (event) => {
        if (event instanceof NavigationEnd) {
          let url = event.url;
          let redirectUrl = event.urlAfterRedirects;
          this.is_auth =
            url.includes('/authentication') ||
            redirectUrl.includes('/authentication');
          console.log(event);
        }
      },
    });
  }
}
