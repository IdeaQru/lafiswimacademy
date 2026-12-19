// src/app/components/reports/reports.component.ts

import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';

// Import services
import { AuthService } from '../../../services/auth.service';

// Import child components
import { StudentReport } from './student-report/student-report';
import { CoachReport } from './coach-report/coach-report';

interface DateRange {
  startDate: string;
  endDate: string;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    StudentReport,
    CoachReport
  ],
  templateUrl: './reports.html',
  styleUrl: './reports.scss'
})
export class Reports implements OnInit, OnDestroy {
  // ==================== AUTH & ROLE ====================
  private isBrowser: boolean;
  currentRole: string | null = null;
  isAdmin = false;

  // Active Tab
  activeTab: 'student' | 'coach' = 'student';

  // Date Range Filter (shared across all tabs)
  dateRange: DateRange = {
    startDate: this.formatDateForInput(this.getFirstDayOfMonth()),
    endDate: this.formatDateForInput(this.getLastDayOfMonth())
  };
  daterange  = this.setThisMonth();

  // Notification
  showNotification = false;
  notificationMessage = '';
  notificationType: 'success' | 'error' | 'info' | 'warning' = 'success';

  constructor(
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    console.log('📊 Reports container initialized');

    // ✅ Get current user role
    if (this.isBrowser) {
      const currentUser = this.authService.getUser();
      this.currentRole = currentUser?.role || null;
      this.isAdmin = this.currentRole === 'admin';

      console.log('👤 Current role:', this.currentRole);
      console.log('🔐 Is admin:', this.isAdmin);
    }

    // ✅ Default tab
    if (!this.isAdmin) {
      // Non-admin: default ke student report
      this.activeTab = 'student';
      console.log('ℹ️ Non-admin user - defaulting to student report');
    }
  }
setToday() {
  this.dateRange = {
    startDate: this.formatDateForInput(new Date()),
    endDate: this.formatDateForInput(new Date())
  };
}
setYesterday() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  this.dateRange = {
    startDate: this.formatDateForInput(yesterday),
    endDate: this.formatDateForInput(yesterday)
  };
}
  ngOnDestroy(): void {
    // Cleanup if needed
  }

  // ==================== TAB MANAGEMENT ====================

  /**
   * ✅ Switch tab
   */
  switchTab(tab: 'student' | 'coach'): void {
    console.log(`📑 Switching to ${tab} tab`);
    this.activeTab = tab;
  }

  // ==================== DATE HELPERS ====================

  private getFirstDayOfMonth(): Date {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  }

  private getLastDayOfMonth(): Date {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth() + 1, 0);
  }

  private formatDateForInput(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getCurrentMonth(): string {
    const now = new Date();
    return now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  }

  // ==================== DATE FILTER ====================

  applyDateFilter(): void {
    if (!this.dateRange.startDate || !this.dateRange.endDate) {
      this.showToast('Silakan pilih tanggal mulai dan akhir', 'warning');
      return;
    }

    const start = new Date(this.dateRange.startDate);
    const end = new Date(this.dateRange.endDate);

    if (start > end) {
      this.showToast('Tanggal mulai tidak boleh lebih besar dari tanggal akhir', 'warning');
      return;
    }

    const daysDiff = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    if (daysDiff > 365) {
      this.showToast('Rentang tanggal maksimal 1 tahun', 'warning');
      return;
    }

    // Force update to trigger ngOnChanges in child components
    this.dateRange = { ...this.dateRange };
  }

  setThisMonth(): void {
    this.dateRange = {
      startDate: this.formatDateForInput(this.getFirstDayOfMonth()),
      endDate: this.formatDateForInput(this.getLastDayOfMonth())
    };
  }

  setLastMonth(): void {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth(), 0);
    
    this.dateRange = {
      startDate: this.formatDateForInput(firstDay),
      endDate: this.formatDateForInput(lastDay)
    };
  }

  setThisYear(): void {
    const today = new Date();
    this.dateRange = {
      startDate: this.formatDateForInput(new Date(today.getFullYear(), 0, 1)),
      endDate: this.formatDateForInput(new Date(today.getFullYear(), 11, 31))
    };
  }

  // ==================== NOTIFICATION (Shared) ====================

  showToast(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'success'): void {
    this.notificationMessage = message;
    this.notificationType = type;
    this.showNotification = true;

    setTimeout(() => {
      this.hideToast();
    }, 5000);
  }

  hideToast(): void {
    this.showNotification = false;
  }

  // Handle toast from child components
  onToast(event: { message: string; type: 'success' | 'error' | 'info' | 'warning' }): void {
    this.showToast(event.message, event.type);
  }
}
