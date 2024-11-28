import { Component } from '@angular/core';
import { RoutePaths } from './shared/RoutePaths';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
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
}
