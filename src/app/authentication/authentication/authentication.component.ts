import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-authentication',
  templateUrl: './authentication.component.html',
  styleUrl: './authentication.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class AuthenticationComponent implements OnInit{
  show_pass: boolean = false
  carousel_img = [
    'assets/icons/carousel_img_1.svg',
    'assets/icons/carousel_img_2.svg',
    'assets/icons/carousel_img_3.svg',
  ]

  activeIndex = 0;

  constructor() { }

  ngOnInit() {
  }

  onIndexChange(index: number): void {
    console.log(index)
    this.activeIndex = index;
  }
}
