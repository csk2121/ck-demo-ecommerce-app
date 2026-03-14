import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  isLoading = signal(false);
  errorMessage = signal('');
  showPassword = signal(false);

  get username() { return this.loginForm.get('username')!; }
  get password() { return this.loginForm.get('password')!; }

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  currentYear = new Date().getFullYear();

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    // Simulate a brief network delay for realistic testing
    setTimeout(() => {
      const { username, password } = this.loginForm.value;
      const result = this.auth.login(username!, password!);

      if (result.success) {
        this.router.navigate(['/home']);
      } else {
        this.errorMessage.set(result.error || 'Login failed.');
        this.isLoading.set(false);
        this.loginForm.get('password')?.reset();
      }
    }, 800);
  }
}
