import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GlobalService } from '../../services/global.service';
import { GlobalFunctions } from '../../GlobalFunctions';

@Component({
  selector: 'app-breadcrumbs',
  templateUrl: './breadcrumbs.component.html',
  styleUrl: './breadcrumbs.component.scss'
})
export class BreadcrumbsComponent implements OnInit{

  global_function = new GlobalFunctions()
  constructor(
    private router: Router,
    public globalService: GlobalService
  ) { }

  ngOnInit() {
    // this.global_function.g_options.forEach((element : any) => {
    //   if(element.function) {
    //     element.function()
    //   }
    // });
  }

  navigateTo(link: string) {
    this.router.navigateByUrl(link);
  }

}
