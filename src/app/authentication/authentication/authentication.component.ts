import {
  Component,
  ElementRef,
  inject,
  OnInit,
  QueryList,
  ViewChild,
  ViewChildren,
  ViewEncapsulation,
} from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationRoutePaths } from '../shared/AuthenticationRoutePaths';
import { Location } from '@angular/common';
import { RoutePaths } from '../../shared/RoutePaths';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AuthService } from '../../shared/services/auth.service';
import { HttpService } from '../../shared/services/http.service';
import { authenticationApiPaths } from '../shared/AuthenticationAPIPaths';
import {passwordPattern, positiveNumberPattern} from '../../shared/global.variables';

@Component({
  selector: 'app-authentication',
  templateUrl: './authentication.component.html',
  styleUrl: './authentication.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class AuthenticationComponent implements OnInit {
  private fb = inject(FormBuilder);
  private http = inject(HttpService);
  private auth = inject(AuthService);
  protected router = inject(Router);
  private location = inject(Location);
  private message = inject(NzMessageService);

  show_pass: boolean = false;
  carousel_img = [
    'assets/icons/carousel_img_1.svg',
    'assets/icons/carousel_img_2.svg',
    'assets/icons/carousel_img_3.svg',
  ];

  activeIndex = 0;
  globalRoutes = new RoutePaths();
  authRoutePath = new AuthenticationRoutePaths();

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  passwordResetForm: FormGroup = this.fb.group({
    email: [undefined, [Validators.required]],
  });

  isSaving: boolean = false;

  ngOnInit() {
    if (
      (
        this.router.url.includes(this.authRoutePath.otp_verification) ||
        this.router.url.includes(this.authRoutePath.reset_password_success)
      ) &&
      !localStorage.getItem('reset_email')
    ) {
      this.router.navigate([
        '/',
        this.globalRoutes.authentication,
        this.authRoutePath.login,
      ]);
    }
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

    this.isSaving = true;
    this.http.postApi(`${authenticationApiPaths.post_login}`, data).subscribe({
      next: (res: any) => {
        this.auth.login(res?.access_token);
        this.isSaving = false;
      },
      error: (err: any) => {
        console.log(err);
        this.auth.failedLogin(err?.error?.detail ?? 'Login failed');
        this.isSaving = false;
      },
    });
  }

  onPasswordReset() {
    const data: any = {
      email: this.passwordResetForm.value?.email,
    };

    this.isSaving = true;
    this.http
      .postApi(`${authenticationApiPaths.reset_password}`, data)
      .subscribe({
        next: (res: any) => {
          this.message.success('Password reset link sent to your email');
          localStorage.setItem('reset_email', data.email);
          this.router.navigate([
            '/',
            this.globalRoutes.authentication,
            this.authRoutePath.otp_verification,
          ]);
          this.isSaving = false;
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(
            err?.error?.message ??
              'Something went wrong while sending password reset link',
          );
          this.isSaving = false;
        },
      });
  }

  // OTP input page
  @ViewChild('input1') otp1!: HTMLInputElement;
  @ViewChild('input2') otp2!: HTMLInputElement;
  @ViewChild('input3') otp3!: HTMLInputElement;
  @ViewChild('input4') otp4!: HTMLInputElement;
  otp = ['', '', '', ''];

  showNewPassword: boolean = false;
  showConfirmPassword: boolean = false;

  resetPasswordForm: FormGroup = this.fb.group({
    newPassword: [undefined, [Validators.required, Validators.pattern(passwordPattern)]],
    confirmPassword: [undefined, [Validators.required]],
  });

  /**
   * Called on each input event.
   * @param currentInput - The current input element.
   * @param nextInput - The next input element to focus (if any).
   */
  onInput(
    currentInput: HTMLInputElement,
    nextInput: HTMLInputElement | null,
  ): void {
    let value = currentInput.value;
    // If more than one character is pasted, only keep the last one
    if (value.length > 1) {
      value = value.charAt(value.length - 1);
      currentInput.value = value;
    }
    // Move focus to the next input if available
    if (value && nextInput) {
      nextInput.focus();
    }
  }

  /**
   * Handles keydown events, moving focus back on Backspace if needed.
   * @param event - The keyboard event.
   * @param currentInput - The current input element.
   * @param prevInput - The previous input element to focus if current is empty.
   */
  onKeyDown(
    event: KeyboardEvent,
    currentInput: HTMLInputElement,
    prevInput: HTMLInputElement | null,
  ): void {
    // When backspace is pressed and the current input is empty, move focus back
    if (event.key === 'Backspace' && currentInput.value === '' && prevInput) {
      prevInput.focus();
    }
    // Restrict input to digits only (ignores control keys)
    if (event.key.length === 1 && !/\d/.test(event.key)) {
      event.preventDefault();
    }
  }

  onPasteOtp(event: ClipboardEvent) {
    event.preventDefault();
    const paste = event.clipboardData?.getData('text');
    if (paste) {
      if(!positiveNumberPattern.test(paste)) {
        this.message.error('Please paste a valid OTP');
        return;
      }
      const otp = paste.split('');
      this.otp1.value = otp[0];
      this.otp2.value = otp[1];
      this.otp3.value = otp[2];
      this.otp4.value = otp[3];
      this.otp = otp;
    }
  }

  onResendOTP() {
    const data = {
      email: localStorage?.getItem('reset_email')
    }

    this.isSaving = true;
    this.http.postApi(`${authenticationApiPaths.resend_otp}`, data).subscribe({
      next: (res: any) => {
        this.message.success('OTP resent successfully');
        this.isSaving = false;
      },
      error: (error: any) => {
        console.log(error);
        this.message.error(error?.error?.message ?? 'Something went wrong.');
        this.isSaving = false;
      },
    });
  }

  onSubmitResetPassword() {
    const newPassword = this.resetPasswordForm.get('newPassword')?.value;
    const confirmPassword =
      this.resetPasswordForm.get('confirmPassword')?.value;

    if (newPassword !== confirmPassword) {
      this.message.error('Passwords do not match');
      return;
    }

    const data: any = {
      otp: `${this.otp[0]}${this.otp[1]}${this.otp[2]}${this.otp[3]}`,
      email: localStorage?.getItem('reset_email'),
      new_password: newPassword,
      confirm_password: confirmPassword,
    };

    this.isSaving = true;
    this.http
      .postApi(`${authenticationApiPaths.password_verify}`, data)
      .subscribe({
        next: (res: any) => {
          this.message.success('Password reset successful');
          this.router.navigate([
            '/',
            this.globalRoutes.authentication,
            this.authRoutePath.reset_password_success,
          ]);
          this.isSaving = false;
        },
        error: (err: any) => {
          console.log(err);
          this.message.error(
            err?.error?.message ??
              'Something went wrong while resetting password',
          );
          this.isSaving = false;
        },
      });
  }
}
