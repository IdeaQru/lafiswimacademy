import { Component, OnInit, OnDestroy, signal, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';
import { takeUntil, finalize } from 'rxjs/operators';
import { AuthService } from '../../../services/auth.service';
import { environment } from '../../../../environments/environment';

interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  totalCoaches: number;
  totalClasses: number;
  studentGrowth: number;
  // Siswa aktif yang sisa sesinya <= threshold (exhausted = sudah habis / minus)
  lowSessionStudents?: { threshold: number; count: number; exhausted: number };
}

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard-home.html',
  styleUrls: ['./dashboard-home.scss']
})
export class DashboardHome implements OnInit, OnDestroy {
  user = signal<any>(null);
  
  isLoading = true;
  
  stats: DashboardStats = {
    totalStudents: 0,
    activeStudents: 0,
    totalCoaches: 0,
    totalClasses: 0,
    studentGrowth: 0,
    lowSessionStudents: { threshold: 2, count: 0, exhausted: 0 }
  };

  private destroy$ = new Subject<void>();

  constructor(
    private authService: AuthService,
    private http: HttpClient,
    private cdr: ChangeDetectorRef  // ← ADD THIS
  ) {
    this.user.set(this.authService.getUser());
  }

  ngOnInit(): void {
    console.log('🏠 Dashboard Home initialized');
    this.loadDashboardData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadDashboardData(): void {
    this.isLoading = true;
    this.cdr.detectChanges(); // ← Force update immediately

    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];

    this.http.get<any>(`${environment.apiUrl}/dashboard/stats`, {
      params: { startDate, endDate }
    })
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges(); // ← Force update after data loaded
        })
      )
      .subscribe({
        next: (response) => {
          console.log('✅ Dashboard stats loaded:', response);
          this.stats = response.data;
          this.cdr.detectChanges(); // ← Force update with new data
        },
        error: (error) => {
          console.error('❌ Error loading dashboard data:', error);
          this.loadMockData();
          this.cdr.detectChanges(); // ← Force update even on error
        }
      });
  }

  private loadMockData(): void {
    console.log('📦 Loading mock data...');
    this.stats = {
      totalStudents: 156,
      activeStudents: 142,
      totalCoaches: 8,
      totalClasses: 24,
      studentGrowth: 8,
      lowSessionStudents: { threshold: 2, count: 9, exhausted: 3 }
    };
  }

  // ==================== UTILITIES ====================

  getCurrentDate(): string {
    return new Date().toLocaleDateString('id-ID', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }

  formatNumber(num: number): string {
    if (!num) return '0';
    return new Intl.NumberFormat('id-ID').format(num);
  }

  getChangeClass(value: number): string {
    if (value > 0) return 'positive';
    if (value < 0) return 'negative';
    return 'neutral';
  }
}
