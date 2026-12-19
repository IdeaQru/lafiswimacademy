// frontend/src/app/core/services/auth.service.ts

import { Injectable, signal, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

interface LoginResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
    user: {
      id: string;
      username: string;
      email: string;
      fullName: string;
      role: string;
    };
  };
}

interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private isBrowser: boolean;
  
  // ✅ CONSTANT KEYS
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'current_user';
  
  currentUser = signal<User | null>(null);
  isAuthenticated = signal<boolean>(false);
  token = signal<string | null>(null);
  error = signal<string | null>(null);
  loading = signal<boolean>(false);

  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      this.checkAuth();
    }
  }

  /**
   * ✅ Check auth on service init
   */
  private checkAuth(): void {
    if (!this.isBrowser) return;

    try {
      const token = localStorage.getItem(this.TOKEN_KEY);
      const userStr = localStorage.getItem(this.USER_KEY);
      
      console.log('🔍 AuthService.checkAuth()');
      console.log('   Token:', token ? 'EXISTS' : 'NOT FOUND');
      console.log('   User:', userStr ? 'EXISTS' : 'NOT FOUND');

      if (token && userStr) {
        const user = JSON.parse(userStr);
        this.token.set(token);
        this.currentUser.set(user);
        this.isAuthenticated.set(true);
        console.log('   ✅ Auth restored:', user.username);
      }
    } catch (error) {
      console.error('❌ checkAuth error:', error);
      this.clearAuth();
    }
  }

  /**
   * ✅ SYNC auth state dari localStorage
   */
  syncAuthState(): void {
    if (!this.isBrowser) return;

    console.log('🔄 AuthService.syncAuthState()');

    try {
      const token = localStorage.getItem(this.TOKEN_KEY);
      const userStr = localStorage.getItem(this.USER_KEY);

      console.log('   Checking localStorage:');
      console.log('   - Token:', token ? 'EXISTS' : 'NOT FOUND');
      console.log('   - User:', userStr ? 'EXISTS' : 'NOT FOUND');

      if (token && userStr) {
        const user = JSON.parse(userStr);
        this.token.set(token);
        this.currentUser.set(user);
        this.isAuthenticated.set(true);
        console.log('   ✅ Synced successfully');
      } else {
        console.log('   ⚠️ No token/user found');
        this.clearAuth();
      }
    } catch (error) {
      console.error('❌ syncAuthState error:', error);
      this.clearAuth();
    }
  }

  /**
   * ✅ Login
   */
  async login(username: string, password: string): Promise<LoginResponse> {
    try {
      this.loading.set(true);
      this.error.set(null);

      console.log('🔑 AuthService.login()');
      console.log('   Username:', username);

      const response = await firstValueFrom(
        this.http.post<LoginResponse>(`${this.apiUrl}/login`, {
          username,
          password
        })
      );

      if (response.success && response.data) {
        // ✅ Save dengan key yang benar
        if (this.isBrowser) {
          localStorage.setItem(this.TOKEN_KEY, response.data.token);
          localStorage.setItem(this.USER_KEY, JSON.stringify(response.data.user));
          
          console.log('   💾 Saved to localStorage:');
          console.log(`      - ${this.TOKEN_KEY}: ${response.data.token.substring(0, 20)}...`);
          console.log(`      - ${this.USER_KEY}: ${response.data.user.username}`);
        }
        
        // Update signals
        this.token.set(response.data.token);
        this.currentUser.set(response.data.user);
        this.isAuthenticated.set(true);
        
        console.log('✅ Login successful:', response.data.user.username);
      }

      this.loading.set(false);
      return response;
      
    } catch (error: any) {
      this.loading.set(false);
      this.error.set(error.error?.message || 'Login failed');
      console.error('❌ Login error:', error);
      throw error;
    }
  }

  /**
   * ✅ Logout
   */
  logout(): void {
    console.log('🚪 AuthService.logout()');
    this.clearAuth();
    this.router.navigate(['/login']);
  }

  /**
   * ✅ Clear auth
   */
  private clearAuth(): void {
    if (this.isBrowser) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
      console.log('   🗑️ Cleared localStorage');
    }
    this.token.set(null);
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
  }

  // ==================== GETTERS ====================
  
  getToken(): string | null {
    return this.token();
  }

  getUser(): User | null {
    return this.currentUser();
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated();
  }

  isBrowserPlatform(): boolean {
    return this.isBrowser;
  }
}
