// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { authGuard } from './guard/auth.guard';
import { roleGuard } from './guard/role.guard';

export const routes: Routes = [
  // =====================================
  // AUTH ROUTES (Public)
  // =====================================
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'registration',
    loadComponent: () => import('./pages/registration/registration').then(m => m.Registration)
  },

  // =====================================
  // DASHBOARD ROUTES (Protected with Roles)
  // =====================================
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard),
    canActivate: [authGuard],
    children: [
      // Dashboard Home - Admin only
      {
        path: '',
        loadComponent: () => import('./pages/sidebar/dashboard-home/dashboard-home').then(m => m.DashboardHome),
        canActivate: [roleGuard],
        data: { roles: ['admin', 'superadmin'] }
      },
      
      // Settings - Admin only
      {
        path: 'settings',
        loadComponent: () => import('./pages/sidebar/user-configuration/user-configuration').then(m => m.UserConfiguration),
        canActivate: [roleGuard],
        data: { roles: ['admin', 'superadmin'] }
      },

      // Class Configuration - Admin only
      {
        path: 'classes',
        loadComponent: () => import('./pages/sidebar/class-configuration/class-configuration').then(m => m.ClassConfiguration),
        canActivate: [roleGuard],
        data: { roles: ['admin', 'superadmin'] }
      },
      
      // Students - Admin only
      {
        path: 'students',
        loadComponent: () => import('./pages/sidebar/students/students').then(m => m.Students),
        canActivate: [roleGuard],
        data: { roles: ['admin', 'superadmin'] }
      },
      
      // Coaches - Admin only
      {
        path: 'coaches',
        loadComponent: () => import('./pages/sidebar/coaches/coaches').then(m => m.Coaches),
        canActivate: [roleGuard],
        data: { roles: ['admin', 'superadmin'] }
      },
      
      // News - Admin only
      {
        path: 'add-news',
        loadComponent: () => import('./pages/sidebar/add-news/add-news').then(m => m.AddNews),
        canActivate: [roleGuard],
        data: { roles: ['admin', 'superadmin'] }
      },
      
      // Schedule - Admin & Coach
      {
        path: 'schedule',
        loadComponent: () => import('./pages/sidebar/schedule/schedule').then(m => m.ScheduleComponent),
        canActivate: [roleGuard],
        data: { roles: ['admin', 'superadmin', 'coach'] }
      },
      
      // Reports - Admin & Coach
      {
        path: 'reports',
        loadComponent: () => import('./pages/sidebar/reports/reports').then(m => m.Reports),
        canActivate: [roleGuard],
        data: { roles: ['admin', 'superadmin', 'coach'] }
      }
    ]
  },

  // =====================================
  // MAIN LAYOUT (Public - Landing Page)
  // =====================================
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home').then(m => m.Home)
      }
    ]
  },

  // =====================================
  // FALLBACK / 404
  // =====================================
  {
    path: '**',
    redirectTo: ''
  }
];
