import { Component, OnInit, inject } from '@angular/core';
import { GlobalService } from '../../services/global.service';
import { Router } from '@angular/router';
import { RoutePaths } from '../../RoutePaths';

@Component({
  selector: 'app-page-not-found',
  templateUrl: './page-not-found.component.html',
  styleUrl: './page-not-found.component.scss',
})
export class PageNotFoundComponent implements OnInit {
  private readonly globalService = inject(GlobalService);
  private readonly router = inject(Router);

  private readonly globalRoutePath = new RoutePaths();

  ngOnInit() {
    this.globalService.isAuthPage = true;
  }

  // On Return to Industry Master
  onGoHome() {
    this.router.navigate([
      '/',
      this.globalRoutePath.masters,
      this.globalRoutePath.industry,
    ]);
  }
}
