// src/app/pages/coaches/coaches.component.ts - COMPLETE FIXED

import { Component, signal, computed, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { Coach } from '../../../models/coach.model';
import { CoachService } from '../../../services/coach.service';

@Component({
  selector: 'app-coaches',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './coaches.html',
  styleUrls: ['./coaches.scss']
})
export class Coaches implements OnInit, OnDestroy {
  // ==================== SIGNALS ====================
  coaches = signal<Coach[]>([]);
  currentIndex = signal(0);
  isAutoSliding = signal(true);
  isLoading = signal(true);
  screenWidth = signal(typeof window !== 'undefined' ? window.innerWidth : 1024);

  // ==================== RXJS ====================
  private destroy$ = new Subject<void>();

  // ==================== COMPUTED SIGNALS ====================
  
  coachesPerSlide = computed(() => {
    const width = this.screenWidth();
    if (width <= 768) return 1;      // Mobile: 1 coach
    if (width <= 1024) return 2;     // Tablet: 2 coaches
    return 3;                         // Desktop: 3 coaches
  });

  totalSlides = computed(() => {
    const coaches = this.coaches();
    if (coaches.length === 0) return 1;
    return Math.ceil(coaches.length / this.coachesPerSlide());
  });

  // ==================== PRIVATE PROPERTIES ====================
  private autoSlideInterval: any;
  private autoSlideDelay = 5000;
  private resizeListener: any;

  // ==================== CONSTRUCTOR ====================
  constructor(private coachService: CoachService) {}

  // ==================== LIFECYCLE HOOKS ====================

  ngOnInit(): void {
    console.log('🏊 Coaches component initialized');
    this.loadCoaches();
    this.setupResizeListener();
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    console.log('🏊 Coaches component destroyed');
    this.stopAutoSlide();
    this.removeResizeListener();
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ==================== SCREEN SIZE DETECTION ====================

  private setupResizeListener(): void {
    if (typeof window === 'undefined') return;

    this.resizeListener = () => {
      const newWidth = window.innerWidth;
      const oldWidth = this.screenWidth();
      
      if (Math.abs(newWidth - oldWidth) > 50) {
        console.log('📱 Screen resized:', oldWidth, '→', newWidth);
        this.screenWidth.set(newWidth);
        
        if (this.currentIndex() >= this.totalSlides()) {
          this.currentIndex.set(0);
        }
      }
    };
    
    window.addEventListener('resize', this.resizeListener);
  }

  private removeResizeListener(): void {
    if (this.resizeListener && typeof window !== 'undefined') {
      window.removeEventListener('resize', this.resizeListener);
    }
  }

  @HostListener('window:orientationchange', ['$event'])
  onOrientationChange(event: any): void {
    console.log('🔄 Orientation changed');
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        this.screenWidth.set(window.innerWidth);
      }
    }, 100);
  }

  // ==================== DATA LOADING ====================

  /**
   * ✅ FIXED: Use pagination endpoint instead of /simple
   */
  loadCoaches(): void {
    console.log('📊 Loading coaches...');
    this.isLoading.set(true);

    // ✅ Use getCoaches with large limit to get all coaches
    this.coachService.getCoaches(
      1,           // page 1
      1000,        // large limit to get all
      'Semua',     // all statuses
      '',          // no search
      'fullName',  // sort by name
      'asc'        // ascending
    )
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (response) => {
        console.log('✅ API Response:', response);
        
        const allCoaches = response.data || [];
        console.log(`✅ Total coaches loaded: ${allCoaches.length}`);
        
        // ✅ Filter only active coaches for public display
        const activeCoaches = allCoaches.filter(c => {
          console.log(`Coach ${c.fullName}: status = "${c.status}"`);
          return c.status === 'Aktif';
        });
        
        console.log('📊 Stats:', {
          total: allCoaches.length,
          active: activeCoaches.length,
          inactive: allCoaches.filter(c => c.status === 'Non-Aktif').length,
          onLeave: allCoaches.filter(c => c.status === 'Cuti').length
        });
        
        console.log('✅ Active coaches for display:', activeCoaches);
        
        this.coaches.set(activeCoaches);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('❌ Error loading coaches:', error);
        this.coaches.set([]);
        this.isLoading.set(false);
      }
    });
  }

  // ==================== PHOTO HANDLING ====================

  getPhotoUrl(photoPath: string | undefined): string {
    if (!photoPath || photoPath.trim() === '') {
      return 'assets/images/default-avatar.svg';
    }

    if (photoPath.startsWith('http') || photoPath.startsWith('https') || photoPath.startsWith('data:')) {
      return photoPath;
    }

    if (photoPath.startsWith('/uploads') || photoPath.startsWith('uploads')) {
      const baseUrl = environment.apiUrl.replace('/api', '');
      return `${baseUrl}${photoPath.startsWith('/') ? '' : '/'}${photoPath}`;
    }

    return 'assets/images/default-avatar.svg';
  }

  // ==================== SLIDE DATA GETTERS ====================

  getCoachesForSlide(slideIndex: number): Coach[] {
    const start = slideIndex * this.coachesPerSlide();
    const end = start + this.coachesPerSlide();
    return this.coaches().slice(start, end);
  }

  getIsCoachActiveForSlide(slideIndex: number, coach: Coach): boolean {
    return slideIndex === this.currentIndex();
  }

  // ==================== CAROUSEL NAVIGATION ====================

  nextSlide(): void {
    const max = this.totalSlides() - 1;
    this.currentIndex.update(current => current >= max ? 0 : current + 1);
    console.log('➡️ Next slide:', this.currentIndex());
  }

  prevSlide(): void {
    const max = this.totalSlides() - 1;
    this.currentIndex.update(current => current <= 0 ? max : current - 1);
    console.log('⬅️ Previous slide:', this.currentIndex());
  }

  goToSlide(index: number): void {
    if (index >= 0 && index < this.totalSlides()) {
      this.currentIndex.set(index);
      this.resetAutoSlide();
      console.log('🎯 Go to slide:', index);
    }
  }

  isCoachActive(coachIndex: number): boolean {
    const slideIndex = Math.floor(coachIndex / this.coachesPerSlide());
    return slideIndex === this.currentIndex();
  }

  // ==================== AUTO SLIDE CONTROLS ====================

  startAutoSlide(): void {
    this.stopAutoSlide();
    
    if (typeof window === 'undefined') return;

    this.autoSlideInterval = setInterval(() => {
      if (this.isAutoSliding()) {
        this.nextSlide();
      }
    }, this.autoSlideDelay);

    console.log('▶️ Auto slide started');
  }

  stopAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.autoSlideInterval = null;
    }
  }

  resetAutoSlide(): void {
    if (this.isAutoSliding()) {
      this.startAutoSlide();
    }
  }

  toggleAutoSlide(): void {
    this.isAutoSliding.update(val => !val);

    if (this.isAutoSliding()) {
      this.startAutoSlide();
      console.log('▶️ Auto slide enabled');
    } else {
      this.stopAutoSlide();
      console.log('⏸️ Auto slide disabled');
    }
  }

  pauseAutoSlide(): void {
    this.stopAutoSlide();
  }

  resumeAutoSlide(): void {
    if (this.isAutoSliding()) {
      this.startAutoSlide();
    }
  }

  // ==================== HELPER METHODS ====================

  getTotalSlides(): number {
    return this.totalSlides();
  }

  getCoachesPerSlide(): number {
    return this.coachesPerSlide();
  }

  getSlideArray(): number[] {
    return Array(this.totalSlides())
      .fill(0)
      .map((_, i) => i);
  }

  trackByCoach(index: number, coach: Coach): string {
    return coach._id || coach.coachId || coach.fullName;
  }

  trackBySlide(index: number): number {
    return index;
  }
}
