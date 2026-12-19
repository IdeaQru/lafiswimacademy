// src/app/app.config.ts - CLEANED UP & OPTIMIZED

import { 
  ApplicationConfig, 
  provideBrowserGlobalErrorListeners, 
  provideZonelessChangeDetection 
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';

/**
 * ✅ APP CONFIG - Main application configuration
 * - Providers untuk Angular features
 * - HTTP Client dengan Auth Interceptor
 * - Client hydration untuk SSR
 */
export const appConfig: ApplicationConfig = {
  providers: [
    // ✅ Error handling
    provideBrowserGlobalErrorListeners(),
    
    // ✅ Change detection (zoneless)
    provideZonelessChangeDetection(),
    
    // ✅ Router
    provideRouter(routes),
    
    // ✅ Client hydration (untuk SSR)
    provideClientHydration(withEventReplay()),
    
    // ✅ HTTP Client dengan Auth Interceptor
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor])
    )
  ]
};
