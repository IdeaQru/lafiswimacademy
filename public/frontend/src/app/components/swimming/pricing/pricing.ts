// src/app/components/swimming/pricing/pricing.ts

import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClassProgramService } from '../../../services/class-program.service';
import { ClassProgram } from '../../../models/class-program.model';

// --- Interfaces ---
interface SubcategoryInfo {
  name: string;
  description: string;
  ageRange: string;
  duration: string;
  benefits: string[];
}

interface PricingPlan {
  code: string;
  planType: string;
  name: string;
  icon: string;
  category: string;
  students: string;
  highlightSubtext: string;
  subcategories: string[];
  subcategoryInfo: { [key: string]: SubcategoryInfo };
  featured: boolean;
  comingSoon: boolean;
  badge?: string;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pricing.html',
  styleUrls: ['./pricing.scss']
})
export class Pricing implements OnInit {
  private classProgramService = inject(ClassProgramService);

  // ⚠️ PASTIKAN NOMOR INI BENAR (Format: 628...)
  // Tanpa '+', tanpa spasi, tanpa strip.
  private readonly ADMIN_WHATSAPP = '628214004677';

  // --- Data Programs (Dinamis dari Konfigurasi Admin) ---
  programs = computed<PricingPlan[]>(() =>
    this.classProgramService.homeClasses().map((cls: ClassProgram) => {
      const activeCats = (cls.categories || []).filter(cat => cat.isActive !== false);
      const subcategoryInfo: { [key: string]: SubcategoryInfo } = {};

      activeCats.forEach(cat => {
        subcategoryInfo[cat.name] = {
          name: cat.name,
          description: cat.description || cls.description || '',
          ageRange: cat.ageRange || cls.participants || '-',
          duration: cat.duration || cls.duration || '60 menit',
          benefits: cat.benefits || []
        };
      });

      return {
        code: cls.code,
        planType: cls.code.toUpperCase(),
        name: cls.name,
        icon: cls.icon || '🏊',
        category: cls.categoryLabel || cls.participants || '',
        students: cls.participants || cls.categoryLabel || '',
        highlightSubtext: cls.highlightSubtext || '📞 Hubungi untuk harga spesial',
        subcategories: activeCats.map(c => c.name),
        subcategoryInfo,
        featured: Boolean(cls.featured),
        comingSoon: Boolean(cls.comingSoon),
        badge: cls.badge || undefined
      };
    })
  );

  // --- State Signals ---
  showModal = signal(false);
  showInfoModal = signal(false);
  submitMessage = signal('');
  submitError = signal('');
  selectedSubcategoryInfo = signal<SubcategoryInfo | null>(null);
  selectedProgramForInfo = signal<string>('');

  // --- Form Models ---
  formName = '';
  formEmail = '';
  formPhone = '';
  formProgram = '';
  formSubcategory = '';
  formMessage = '';

  ngOnInit(): void {
    this.classProgramService.loadPublicClasses().subscribe();
  }

  // --- Actions ---

  openInquiryModal(program?: string, subcategory?: string): void {
    if (program) {
      this.formProgram = program;
      this.formSubcategory = subcategory || '';
    }
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
    this.resetForm();
  }

  openInfoModal(subcategoryName: string, currentProgram: string): void {
    const program = this.programs().find(p => p.name === currentProgram);
    if (program && program.subcategoryInfo[subcategoryName]) {
      this.selectedProgramForInfo.set(currentProgram);
      this.selectedSubcategoryInfo.set(program.subcategoryInfo[subcategoryName]);
      this.showInfoModal.set(true);
    }
  }

  closeInfoModal(): void {
    this.showInfoModal.set(false);
    this.selectedSubcategoryInfo.set(null);
    this.selectedProgramForInfo.set('');
  }

  onProgramSelectChange(): void {
    this.formSubcategory = '';
  }

  // ✅ LOGIC WHATSAPP YANG AMAN
  sendToWhatsApp(): void {
    const name = this.formName?.trim() || '';
    const email = this.formEmail?.trim() || '';
    const phone = this.formPhone?.trim() || '';
    const program = this.formProgram?.trim() || '';
    const subcategory = this.formSubcategory?.trim() || '';
    const message = this.formMessage?.trim() || '-';

    if (!name || !email || !phone || !program || !subcategory) {
      this.submitError.set('⚠️ Harap lengkapi semua data wajib!');
      return;
    }

    const rawText =
`*INQUIRY FORM - LAFI SWIMMING ACADEMY*

Nama: ${name}
Email: ${email}
No HP: ${phone}
Program: ${program}
Tipe: ${subcategory}
Pesan: ${message}`;

    const encodedText = encodeURIComponent(rawText);
    const targetNumber = '6282140044677';
    const url = `https://wa.me/${targetNumber}?text=${encodedText}`;

    window.open(url, '_blank');

    this.submitMessage.set('✅ WhatsApp terbuka!');
    this.submitError.set('');
    setTimeout(() => this.closeModal(), 2000);
  }

  contactWhatsApp(): void {
    const cleanNumber = this.ADMIN_WHATSAPP.replace(/\D/g, '');
    const text = encodeURIComponent('Halo Lafi Swimming Academy, saya ingin bertanya info kursus renang.');
    window.open(`https://api.whatsapp.com/send?phone=${cleanNumber}&text=${text}`, '_blank');
  }

  resetForm(): void {
    this.formName = '';
    this.formEmail = '';
    this.formPhone = '';
    this.formProgram = '';
    this.formSubcategory = '';
    this.formMessage = '';
    this.submitMessage.set('');
    this.submitError.set('');
  }

  handleProgramClick(program: PricingPlan): void {
    if (program.comingSoon) {
      alert(`${program.name} akan segera hadir!\n\nHubungi: ${this.ADMIN_WHATSAPP}`);
    } else {
      this.openInquiryModal(program.name);
    }
  }

  contactPhone(): void {
    window.location.href = `tel:+${this.ADMIN_WHATSAPP}`;
  }

  contactEmail(): void {
    window.location.href = 'mailto:info@lafiswimaacademy.com';
  }

  // --- Helpers ---

  getCardClass(program: PricingPlan): string {
    const classes = ['pricing-card'];
    if (program.code === 'baby') classes.push('baby-swimming');
    else if (program.code === 'private') classes.push('private-training');
    else if (program.code === 'semiPrivate') classes.push('semi-private');
    else if (program.code === 'group') classes.push('group-class');
    else classes.push('private-training');

    if (program.featured) classes.push('featured');
    return classes.join(' ');
  }

  getHighlightClass(program: PricingPlan): string {
    if (program.featured) return 'inquiry-highlight featured-highlight';
    if (program.code === 'group') return 'inquiry-highlight group-highlight';
    return 'inquiry-highlight';
  }

  getBadgeClass(program: PricingPlan): string {
    if (program.comingSoon) return 'coming-soon-badge';
    if (program.featured) return 'featured-badge';
    if (program.badge?.includes('Terjangkau')) return 'featured-badge yellow';
    return 'featured-badge';
  }

  getSubcategoriesForProgram(programName: string): string[] {
    return this.programs().find(p => p.name === programName)?.subcategories || [];
  }

  trackByProgramName(index: number, program: PricingPlan): string {
    return program.code || program.name;
  }

  trackBySubcategory(index: number, subcategory: string): string {
    return subcategory;
  }
}
