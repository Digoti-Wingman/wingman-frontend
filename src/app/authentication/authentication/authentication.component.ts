import { Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationRoutePaths } from '../shared/AuthenticationRoutePaths';
import { GlobalFunctions } from '../../shared/GlobalFunctions';
import { Location } from '@angular/common';
import { RoutePaths } from '../../shared/RoutePaths';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from '../shared/services/authentication.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-authentication',
  templateUrl: './authentication.component.html',
  styleUrl: './authentication.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class AuthenticationComponent implements OnInit {
  private fb = inject(FormBuilder);
  private http = inject(AuthenticationService);
  private auth = inject(AuthService);

  show_pass: boolean = false;
  carousel_img = [
    'assets/icons/carousel_img_1.svg',
    'assets/icons/carousel_img_2.svg',
    'assets/icons/carousel_img_3.svg',
  ];

  activeIndex = 0;
  router_url: any;
  globalRoutePath = new RoutePaths();
  authRoutePath = new AuthenticationRoutePaths();

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  constructor(
    private router: Router,
    private location: Location,
  ) {}

  ngOnInit() {
    this.router_url = this.router.url.split('/');
  }

  onIndexChange(index: number): void {
    this.activeIndex = index;
  }

  // otp change focus
  moveFocus(
    event: KeyboardEvent,
    currentInput: HTMLInputElement,
    nextInput: HTMLInputElement | null,
  ): void {
    const inputValue = (event.target as HTMLInputElement).value;

    if (inputValue.length === 1 && nextInput) {
      nextInput.focus();
    } else if (event.key === 'Backspace' && currentInput.value === '') {
      const previousInput =
        currentInput.previousElementSibling as HTMLInputElement;
      if (previousInput) {
        previousInput.focus();
      }
    }
  }

  // go back url
  onBack() {
    this.location.back();
  }

  onLogin() {
    const data: any = {};
    data['email'] = this.loginForm
      .get('email')
      ?.value?.toString()
      ?.toLowerCase();
    data['password'] = this.loginForm.get('password')?.value;

    this.http.postLogin(data).subscribe({
      next: (res: any) => {
        this.auth.login(res?.access_token);
      },
      error: (err: any) => {
        console.log(err);
        this.auth.failedLogin(err?.error?.detail ?? 'Login failed');
      },
    });
  }
}
