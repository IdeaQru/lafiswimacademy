// src/app/guard/role.guard.ts

import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.getUser();

  // Check if user is logged in
  if (!user) {
    router.navigate(['/login']);
    return false;
  }

  // Get allowed roles from route data
  const allowedRoles: string[] = route.data['roles'] || [];

  // If no roles specified, allow access
  if (allowedRoles.length === 0) {
    return true;
  }

  // Check if user's role is in allowed roles
  if (allowedRoles.includes(user.role)) {
    return true;
  }

  // Access denied - redirect based on role
  console.warn(`Access denied for role: ${user.role}`);
  
  // Redirect to appropriate page based on role
  if (user.role === 'coach') {
    router.navigate(['/dashboard/schedule']);
  } else {
    router.navigate(['/dashboard']);
  }

  return false;
};
