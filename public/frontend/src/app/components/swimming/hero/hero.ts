import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.scss']
})
export class Hero {
  private router = inject(Router);

  // Navigate to registration page
  navigateToRegistration(): void {
    this.router.navigate(['/registration']);
  }

  // Scroll to programs section
  scrollToPrograms(event: Event): void {
    event.preventDefault();
    const element = document.querySelector('#programs');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
