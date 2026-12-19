// frontend/src/app/core/http/auth.interceptor.ts - UPDATED FOR SIGNALS

import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';

/**
 * ✅ Auth Interceptor - Updated to use Angular Signals
 * Automatically adds token to all HTTP requests
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // ✅ GET TOKEN dari signal
  const token = authService.getToken();

  // console.log('🌐 [AUTH INTERCEPTOR]');
  // console.log('   URL:', req.url);
  // console.log('   Method:', req.method);
  // console.log('   Token:', token ? `✅ (${token.length} chars)` : '❌ Not found');

  // ✅ JIKA ADA TOKEN, ADD KE HEADER
  if (token) {
    // console.log('   ✅ Adding Authorization header');
    // console.log('      Token preview:', token.substring(0, 30) + '...');
    
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  } else {
    console.warn('   ⚠️ No token available');
  }

  return next(req).pipe(
    catchError((error) => {
      console.error('❌ [AUTH INTERCEPTOR] HTTP Error:', {
        status: error.status,
        statusText: error.statusText,
        message: error.message,
        url: error.url
      });

      // ✅ HANDLE 401 UNAUTHORIZED
      if (error.status === 401) {
        console.warn('🔐 [AUTH INTERCEPTOR] 401 Unauthorized - Token invalid or expired');
        // console.log('   Logging out and redirecting to login...');
        authService.logout();
        router.navigate(['/login']);
      }

      return throwError(() => error);
    })
  );
};
