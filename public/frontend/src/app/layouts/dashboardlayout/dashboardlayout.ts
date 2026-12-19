import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardNav } from '../../components/dashboard-nav/dashboard-nav';
import { DashboardSidebar } from '../../components/dashboard-sidebar/dashboard-sidebar';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    DashboardNav,
    DashboardSidebar
  ],
  templateUrl: './dashboardlayout.html',
  styleUrls: ['./dashboardlayout.scss']
})
export class DashboardLayoutComponent {}
