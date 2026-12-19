// src/app/components/dashboard-sidebar/dashboard-sidebar.component.ts

import { Component, signal, inject, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarService } from '../../services/sidebar.service';
import { AuthService } from '../../services/auth.service';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
  badge?: string;
  roles?: string[]; // ← Add roles (optional)
}

@Component({
  selector: 'app-dashboard-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard-sidebar.html',
  styleUrls: ['./dashboard-sidebar.scss']
})
export class DashboardSidebar implements OnInit {
  private sidebarService = inject(SidebarService);
  private authService = inject(AuthService);

  // User role
  userRole = signal<string>('guest');

  // All menu items with roles
  private allMenuItems: MenuItem[] = [
    { 
      icon: '📊', 
      label: 'Dashboard', 
      route: '/dashboard',
      roles: ['admin', 'superadmin']
    },
    { 
      icon: '👥', 
      label: 'Siswa', 
      route: '/dashboard/students',
      roles: ['admin', 'superadmin']
    },
    { 
      icon: '👨‍🏫', 
      label: 'Coaches', 
      route: '/dashboard/coaches',
      roles: ['admin', 'superadmin']
    },
    { 
      icon: '📅', 
      label: 'Penjadwalan', 
      route: '/dashboard/schedule',
      roles: ['admin', 'superadmin', 'coach']
    },
    { 
      icon: '📰', 
      label: 'Add News', 
      route: '/dashboard/add-news',
      roles: ['admin', 'superadmin']
    },
    { 
      icon: '📈', 
      label: 'Laporan', 
      route: '/dashboard/reports',
      roles: ['admin', 'superadmin', 'coach']
    },
    {
      icon: '🏊',
      label: 'Kelola Kelas',
      route: '/dashboard/classes',
      roles: ['admin', 'superadmin']
    },
    { 
      icon: '⚙️', 
      label: 'User Configuration', 
      route: '/dashboard/settings',
      roles: ['admin', 'superadmin']
    }
  ];

  // ← FILTERED menu items based on role
  menuItems = computed(() => {
    const role = this.userRole();
    return this.allMenuItems.filter(item => {
      // If no roles specified, show to everyone
      if (!item.roles || item.roles.length === 0) {
        return true;
      }
      // Check if user's role is in allowed roles
      return item.roles.includes(role);
    });
  });

  ngOnInit(): void {
    const currentUser = this.authService.getUser();
    this.userRole.set(currentUser?.role || 'guest');
    
    console.log('👤 User role:', this.userRole());
    console.log('📋 Visible menu items:', this.menuItems().length);
  }

  // Get isOpen from service
  get isOpen() {
    return this.sidebarService.isOpen;
  }

  // Close sidebar
  close() {
    this.sidebarService.close();
  }
}
