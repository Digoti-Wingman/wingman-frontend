import { Component, OnInit } from '@angular/core';
import { RoutePaths } from './shared/RoutePaths';
import { Router, NavigationEnd } from '@angular/router';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  isCollapsed = false;

  route_path = new RoutePaths()

  side_nav = [
    {
      icon: 'appstore-add',
      title: 'Dashboard',
      routerLink: this.route_path?.dashboard
    }, 
    {
      icon: 'file-text',
      title: 'Documents',
      routerLink: this.route_path?.documents
    }, 
    {
      icon: 'product',
      title: 'Industry',
      routerLink: this.route_path?.industry
    }, 
    {
      icon: 'product',
      title: 'Product',
      routerLink: this.route_path?.product
    }, 
    {
      icon: 'product',
      title: 'Focus Geography',
      routerLink: this.route_path?.focus_geography
    }, 
  ]

  is_auth: boolean = true

  constructor(
    private router: Router
  ) { }

  ngOnInit() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        let url = event.url.split('/')
        if(url[2] === 'login' || url[2] === 'register') {
          this.is_auth = true
        }else {
          this.is_auth = false
        }
      }
    });
  }
}
