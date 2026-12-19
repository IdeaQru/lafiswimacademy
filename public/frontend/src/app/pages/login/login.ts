import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {
  username = '';
  password = '';
  errorMessage = signal('');
  isLoading = signal(false);

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    // Redirect if already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  async onSubmit(): Promise<void> {
    // Validation
    if (!this.username || !this.password) {
      this.errorMessage.set('Username dan password harus diisi');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      // Call backend API with async/await
      const response = await this.authService.login(this.username, this.password);
      
      console.log('Login successful:', response);
      
      // Navigate to dashboard
      this.router.navigate(['/dashboard']);
      
    } catch (error: any) {
      console.error('Login error:', error);
      
      // Set error message
      if (error.error?.message) {
        this.errorMessage.set(error.error.message);
      } else if (error.status === 0) {
        this.errorMessage.set('Tidak dapat terhubung ke server. Pastikan backend berjalan di http://localhost:3000');
      } else {
        this.errorMessage.set('Terjadi kesalahan. Silakan coba lagi.');
      }
      
    } finally {
      this.isLoading.set(false);
    }
  }

  backToHome(): void {
    this.router.navigate(['/']);
  }
}
