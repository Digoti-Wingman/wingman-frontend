import { Component, OnInit, inject } from '@angular/core';
import { Location } from '@angular/common';
import { GlobalService } from '../../services/global.service';

@Component({
  selector: 'app-page-not-found',
  templateUrl: './page-not-found.component.html',
  styleUrl: './page-not-found.component.scss'
})
export class PageNotFoundComponent implements OnInit{

  private readonly globalService = inject(GlobalService)
  private readonly location = inject(Location)

  ngOnInit() {
    this.globalService.isAuth = true
  }

  onBack() {
    this.location.back()
  }

}
