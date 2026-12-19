import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DashboardNav } from '../../components/dashboard-nav/dashboard-nav';
import { DashboardSidebar } from '../../components/dashboard-sidebar/dashboard-sidebar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, DashboardNav, DashboardSidebar, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard {
  user = computed(() => this.authService.currentUser());
  isAuthenticated = computed(() => this.authService.isAuthenticated());

  constructor(
    public authService: AuthService,
    private router: Router
  ) {
    if (!this.isAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }
}
