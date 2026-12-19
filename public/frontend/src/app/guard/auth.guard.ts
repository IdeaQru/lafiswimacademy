// frontend/src/app/core/guards/auth.guard.ts

import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const platformId = inject(PLATFORM_ID);

  console.log('═══════════════════════════════════════════');
  console.log('🔐 AUTH GUARD CHECK');
  console.log('═══════════════════════════════════════════');
  console.log('📍 URL:', state.url);

  // ✅ Check if running in browser
  if (!isPlatformBrowser(platformId)) {
    console.log('⚠️ Not running in browser, denying access');
    return false;
  }

  // ✅ MATCH KEYS: Use 'auth_token' (same as AuthService)
  const TOKEN_KEY = 'auth_token';
  const USER_KEY = 'current_user';

  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const userStr = localStorage.getItem(USER_KEY);

    console.log('📋 localStorage check:');
    console.log(`   - ${TOKEN_KEY}:`, token ? 'EXISTS' : 'NOT FOUND');
    console.log(`   - ${USER_KEY}:`, userStr ? 'EXISTS' : 'NOT FOUND');

    if (token && userStr) {
      console.log('✅ Token found in localStorage');

      // ✅ Sync auth service
      console.log('🔄 Syncing auth service...');
      authService.syncAuthState();

      const isLoggedIn = authService.isLoggedIn();
      console.log('   Auth service logged in:', isLoggedIn);

      if (isLoggedIn) {
        console.log('✅ Authorization granted');
        console.log('═══════════════════════════════════════════\n');
        return true;
      }
    }

    // ❌ No token found
    console.log('❌ No valid token, redirecting to login');
    console.log('═══════════════════════════════════════════\n');

    router.navigate(['/login'], { 
      queryParams: { returnUrl: state.url } 
    });
    
    return false;

  } catch (error) {
    console.error('❌ Error in auth guard:', error);
    console.log('═══════════════════════════════════════════\n');
    
    router.navigate(['/login']);
    return false;
  }
};
