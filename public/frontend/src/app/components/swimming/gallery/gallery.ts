import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrls: ['./gallery.scss']
})
export class Gallery {
  private router = inject(Router);

  // 6 Gallery Images dari folder assets/gallery
  galleryImages = signal<string[]>([
    '/assets/gallery/DSC00031.jpg',
    '/assets/gallery/DSC06275.jpg',
    '/assets/gallery/DSC06469.jpg',
    '/assets/gallery/DSC07243.jpg',
    '/assets/gallery/DSC07624.jpg',
    '/assets/gallery/DSC07655.jpg'
  ]);

  // First row (3 images - runs right)
  getFirstRow(): string[] {
    return this.galleryImages().slice(0, 3);
  }

  // Second row (3 images - runs left)
  getSecondRow(): string[] {
    return this.galleryImages().slice(3, 6);
  }

  // Navigate to registration page
  navigateToRegistration(): void {
    this.router.navigate(['/registration']);
  }
}
