import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, UserLoginPayload } from '../../service/auth/auth.service';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class Signup {
  credentials: UserLoginPayload = {
    phone_Number: '',
    password: '',
  };

  showPassword = false;
  isBusy = false;
  error: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(loginForm: NgForm): void {
    this.error = null;

    this.isBusy = true;
    this.authService.userLogin(this.credentials).subscribe({
      next: (resp) => {
        if (resp?.status?.toLowerCase() === 'success' && resp?.data) {
          localStorage.setItem('userLoginResponse', JSON.stringify(resp));
          const name = `${resp.data.first_Name || ''} ${resp.data.last_Name || ''}`.trim();
          localStorage.setItem('userName', name || 'User');
          localStorage.setItem('userData', JSON.stringify(resp.data));

          this.isBusy = false;
          this.router.navigate(['/dashboard']);
        } else {
          this.isBusy = false;
          this.error = resp?.message || 'Login failed. Please check your credentials.';
        }
      },
      error: (err) => {
        this.isBusy = false;
        this.error = err?.error?.message || 'Invalid phone number or password.';
      },
    });
  }
}

