import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav.html',
  styleUrls: ['./nav.scss']
})
export class Nav {
  isMenuOpen = signal(false);
  isScrolled = signal(false);

  constructor(private router: Router) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMenu(): void {
    this.isMenuOpen.update(value => !value);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    this.closeMenu();
    
    setTimeout(() => {
      const element = document.querySelector(sectionId);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 150);
  }

  navigateToLogin(event: Event): void {
    event.preventDefault();
    this.closeMenu();
    this.router.navigate(['/login']);
  }
    navigateToRegistration(event: Event) {
    event.preventDefault();
    this.isMenuOpen.set(false);
    this.router.navigate(['/registration']);
  }
}
