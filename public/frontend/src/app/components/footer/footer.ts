// src/app/components/footer/footer.component.ts

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClassProgramService } from '../../services/class-program.service';

interface MitraLogo {
  name: string;
  path: string;
}

interface SocialLink {
  name: string;
  icon: string; // Font Awesome class
  url: string;
  color: string; // Brand color
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.scss']
})
export class Footer implements OnInit {
  private classProgramService = inject(ClassProgramService);
  currentYear = new Date().getFullYear();
  homePrograms = this.classProgramService.homeClasses;

  ngOnInit(): void {
    this.classProgramService.loadPublicClasses().subscribe();
  }

  // Mitra Logos
  mitraLogos: MitraLogo[] = [
    { name: 'Four Point', path: '/assets/mitra/Four Point.png' },
    { name: 'Harris Hotel', path: '/assets/mitra/Harris Hotel logo.png' },
    { name: 'Cikal', path: '/assets/mitra/Logo Cikal.png' },
    { name: 'Sheraton', path: '/assets/mitra/Logo Sheraton.jpg' },
    { name: 'Sekolah At-Taqwa', path: '/assets/mitra/Sekolah At-taqwa.png' },
    { name: 'SERC', path: '/assets/mitra/SERC.png' }
  ];

  // Social Links with Font Awesome icons
  socialLinks: SocialLink[] = [
    { 
      name: 'Facebook', 
      icon: 'fab fa-facebook-f', 
      url: 'https://facebook.com/lafiswimming',
      color: '#1877F2'
    },
    { 
      name: 'Instagram', 
      icon: 'fab fa-instagram', 
      url: 'https://instagram.com/lafiswimming',
      color: '#E4405F'
    },
    { 
      name: 'YouTube', 
      icon: 'fab fa-youtube', 
      url: 'https://youtube.com/@lafiswimming',
      color: '#FF0000'
    },
    { 
      name: 'TikTok', 
      icon: 'fab fa-tiktok', 
      url: 'https://tiktok.com/@lafiswimming',
      color: '#000000'
    },
    { 
      name: 'WhatsApp', 
      icon: 'fab fa-whatsapp', 
      url: 'https://wa.me/6282140044677',
      color: '#25D366'
    }
  ];

  quickLinks = [
    { label: 'Beranda', anchor: '#home' },
    { label: 'Tentang Kami', anchor: '#about' },
    { label: 'Program', anchor: '#programs' },
    { label: 'Pelatih', anchor: '#coaches' },
    { label: 'Berita', anchor: '#news' },
    { label: 'Kontak', anchor: '#contact' }
  ];

  programs = [
    { label: 'Baby Swimming', anchor: '#programs' },
    { label: 'Kids Class', anchor: '#programs' },
    { label: 'Teen & Adult', anchor: '#programs' },
    { label: 'Private Training', anchor: '#programs' },
    { label: 'Competition Team', anchor: '#programs' }
  ];

  scrollToSection(anchor: string, event: Event): void {
    event.preventDefault();
    const element = document.querySelector(anchor);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
