import { Component, inject, OnInit } from '@angular/core';
import { GlobalService } from '../../shared/services/global.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  private readonly globalService = inject(GlobalService)

  ngOnInit() {
    this.globalService.breadcrumbs = [
      {
        title: 'Dashboard',
        routerLink: '/dashboard',
      },
    ];
  }

}
