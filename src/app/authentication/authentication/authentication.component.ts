import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationRoutePaths } from '../shared/AuthenticationRoutePaths';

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
  router_url: any;
  route_path = new AuthenticationRoutePaths()

  constructor(
    private router: Router
  ) { }

  ngOnInit() {
    this.router_url = this.router.url.split('/')
  }

  onIndexChange(index: number): void {
    this.activeIndex = index;
  }

  // otp change focus
  moveFocus(event: KeyboardEvent, currentInput: HTMLInputElement, nextInput: HTMLInputElement | null): void {
    const inputValue = (event.target as HTMLInputElement).value;
  
    if (inputValue.length === 1 && nextInput) {
      nextInput.focus();
    } else if (event.key === 'Backspace' && currentInput.value === '') {
      const previousInput = currentInput.previousElementSibling as HTMLInputElement;
      if (previousInput) {
        previousInput.focus();
      }
    }
  }
  
}
