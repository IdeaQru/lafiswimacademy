import { Component, signal, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SidebarService } from '../../services/sidebar.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dashboard-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard-nav.html',
  styleUrls: ['./dashboard-nav.scss']
})
export class DashboardNav {
  isUserMenuOpen = signal(false);

  private authService = inject(AuthService);
  private router = inject(Router);
  private sidebarService = inject(SidebarService);

  get user() {
    return this.authService.currentUser;
  }

  toggleSidebar() {
    this.sidebarService.toggle();
  }

  toggleUserMenu() {
    this.isUserMenuOpen.update(val => !val);
  }

  logout(): void {
    Swal.fire({
      title: 'Konfirmasi Logout',
      text: 'Apakah Anda yakin ingin keluar dari sistem?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#667eea',
      cancelButtonColor: '#d33',
      confirmButtonText: '✓ Ya, Logout',
      cancelButtonText: '✕ Batal',
      background: '#fff',
      backdrop: 'rgba(0,0,0,0.4)',
      customClass: {
        popup: 'logout-popup',
        title: 'logout-title',
        confirmButton: 'logout-confirm-btn',
        cancelButton: 'logout-cancel-btn'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Show loading
        Swal.fire({
          title: 'Logging out...',
          text: 'Mohon tunggu sebentar',
          icon: 'info',
          allowOutsideClick: false,
          allowEscapeKey: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        // Perform logout
        setTimeout(() => {
          this.authService.logout();
          this.isUserMenuOpen.set(false);

          // Show success message
          Swal.fire({
            title: 'Logout Berhasil!',
            text: 'Anda telah keluar dari sistem',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false,
            background: '#fff',
            customClass: {
              popup: 'success-popup'
            }
          }).then(() => {
            this.router.navigate(['/login']);
          });
        }, 500);
      }
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-menu')) {
      this.isUserMenuOpen.set(false);
    }
  }
}
