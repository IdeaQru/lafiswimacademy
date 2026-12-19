// frontend/src/app/pages/sidebar/class-configuration/class-configuration.ts

import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClassProgramService } from '../../../services/class-program.service';
import {
  ClassCategory,
  ClassProgram,
  ClassToggleField,
  ScheduleMode
} from '../../../models/class-program.model';

interface EditableCategory {
  _id?: string;
  name: string;
  isActive: boolean;
  description: string;
  ageRange: string;
  duration: string;
  benefitsText: string;
}

interface EditableClassForm {
  _id?: string;
  code: string;
  name: string;
  icon: string;
  categoryLabel: string;
  participants: string;
  duration: string;
  description: string;
  highlightSubtext: string;
  badge: string;
  featured: boolean;
  comingSoon: boolean;
  scheduleMode: ScheduleMode;
  displayOrder: number;
  isActive: boolean;
  showOnHome: boolean;
  showOnRegistration: boolean;
  categories: EditableCategory[];
}

@Component({
  selector: 'app-class-configuration',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './class-configuration.html',
  styleUrls: ['./class-configuration.scss']
})
export class ClassConfiguration implements OnInit {
  private classService = inject(ClassProgramService);

  classes = signal<ClassProgram[]>([]);
  isLoading = signal<boolean>(false);
  isSaving = signal<boolean>(false);
  togglingKey = signal<string | null>(null);

  // Toast / Alert feedback
  successMessage = signal<string>('');
  errorMessage = signal<string>('');

  // Modal state
  showModal = signal<boolean>(false);
  isEditMode = signal<boolean>(false);
  form: EditableClassForm = this.createEmptyForm();

  // Delete confirmation modal
  showDeleteModal = signal<boolean>(false);
  deletingClass = signal<ClassProgram | null>(null);

  // Stats
  totalClasses = computed(() => this.classes().length);
  activeClassesCount = computed(() => this.classes().filter(c => c.isActive).length);
  inactiveClassesCount = computed(() => this.classes().filter(c => !c.isActive).length);
  activeCategoriesCount = computed(() =>
    this.classes().reduce(
      (sum, c) => sum + (c.isActive ? (c.categories || []).filter(cat => cat.isActive !== false).length : 0),
      0
    )
  );

  ngOnInit(): void {
    this.loadClasses();
  }

  loadClasses(): void {
    this.isLoading.set(true);
    this.classService.getAdminClasses().subscribe({
      next: (list) => {
        this.classes.set(list);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('❌ Error loading classes:', err);
        this.showError(err.error?.message || 'Gagal memuat daftar kelas');
        this.isLoading.set(false);
      }
    });
  }

  // ==================== QUICK TOGGLES ====================

  toggleField(cls: ClassProgram, field: ClassToggleField): void {
    if (!cls._id) return;
    const key = `${cls._id}:${field}`;
    if (this.togglingKey() === key) return;

    this.togglingKey.set(key);
    const nextValue = !cls[field];

    this.classService.toggleClassField(cls._id, field, nextValue).subscribe({
      next: (res) => {
        this.classes.update(list =>
          list.map(item =>
            item._id === cls._id
              ? { ...item, ...res.data, studentCount: item.studentCount }
              : item
          )
        );
        this.showSuccess(res.message || 'Pengaturan kelas diperbarui');
        this.togglingKey.set(null);
      },
      error: (err) => {
        this.showError(err.error?.message || 'Gagal mengubah pengaturan');
        this.togglingKey.set(null);
      }
    });
  }

  toggleCategory(cls: ClassProgram, cat: ClassCategory): void {
    if (!cls._id || !cat._id) return;
    const key = `${cls._id}:cat:${cat._id}`;
    if (this.togglingKey() === key) return;

    this.togglingKey.set(key);
    const nextValue = !cat.isActive;

    this.classService.toggleCategory(cls._id, cat._id, nextValue).subscribe({
      next: (res) => {
        this.classes.update(list =>
          list.map(item =>
            item._id === cls._id
              ? { ...item, ...res.data, studentCount: item.studentCount }
              : item
          )
        );
        this.showSuccess(res.message || 'Status sub-kategori diperbarui');
        this.togglingKey.set(null);
      },
      error: (err) => {
        this.showError(err.error?.message || 'Gagal mengubah status sub-kategori');
        this.togglingKey.set(null);
      }
    });
  }

  isToggling(clsId: string | undefined, suffix: string): boolean {
    if (!clsId) return false;
    return this.togglingKey() === `${clsId}:${suffix}`;
  }

  // ==================== ADD / EDIT MODAL ====================

  openCreateModal(): void {
    const maxOrder = this.classes().reduce((max, c) => Math.max(max, c.displayOrder || 0), 0);
    this.form = this.createEmptyForm(maxOrder + 1);
    this.isEditMode.set(false);
    this.showModal.set(true);
  }

  openEditModal(cls: ClassProgram): void {
    this.form = {
      _id: cls._id,
      code: cls.code,
      name: cls.name,
      icon: cls.icon || '🏊',
      categoryLabel: cls.categoryLabel || '',
      participants: cls.participants || '',
      duration: cls.duration || '60 menit',
      description: cls.description || '',
      highlightSubtext: cls.highlightSubtext || '📞 Hubungi untuk harga spesial',
      badge: cls.badge || '',
      featured: Boolean(cls.featured),
      comingSoon: Boolean(cls.comingSoon),
      scheduleMode: cls.scheduleMode || 'private',
      displayOrder: cls.displayOrder ?? 1,
      isActive: cls.isActive !== false,
      showOnHome: cls.showOnHome !== false,
      showOnRegistration: cls.showOnRegistration !== false,
      categories: (cls.categories || []).map(cat => ({
        _id: cat._id,
        name: cat.name,
        isActive: cat.isActive !== false,
        description: cat.description || '',
        ageRange: cat.ageRange || '',
        duration: cat.duration || cls.duration || '60 menit',
        benefitsText: (cat.benefits || []).join('\n')
      }))
    };
    this.isEditMode.set(true);
    this.showModal.set(true);
  }

  closeModal(): void {
    if (this.isSaving()) return;
    this.showModal.set(false);
  }

  onNameInput(): void {
    if (!this.isEditMode() && this.form.name) {
      this.form.code = this.form.name
        .replace(/[^a-zA-Z0-9\s]/g, '')
        .trim()
        .split(/\s+/)
        .map((word, idx) =>
          idx === 0
            ? word.toLowerCase()
            : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join('');
    }
  }

  addCategoryRow(): void {
    this.form.categories.push({
      name: '',
      isActive: true,
      description: '',
      ageRange: '',
      duration: this.form.duration || '60 menit',
      benefitsText: ''
    });
  }

  removeCategoryRow(index: number): void {
    this.form.categories.splice(index, 1);
  }

  saveClass(): void {
    if (!this.form.name.trim()) {
      this.showError('Nama kelas wajib diisi');
      return;
    }

    if (!this.isEditMode() && !this.form.code.trim()) {
      this.showError('Code kelas wajib diisi');
      return;
    }

    const categories: ClassCategory[] = this.form.categories
      .filter(c => c.name.trim())
      .map(c => ({
        ...(c._id ? { _id: c._id } : {}),
        name: c.name.trim(),
        isActive: c.isActive,
        description: c.description.trim(),
        ageRange: c.ageRange.trim(),
        duration: c.duration.trim() || this.form.duration || '60 menit',
        benefits: c.benefitsText
          .split('\n')
          .map(line => line.trim())
          .filter(Boolean)
      }));

    const payload: Partial<ClassProgram> = {
      code: this.form.code.trim(),
      name: this.form.name.trim(),
      icon: this.form.icon.trim() || '🏊',
      categoryLabel: this.form.categoryLabel.trim(),
      participants: this.form.participants.trim(),
      duration: this.form.duration.trim() || '60 menit',
      description: this.form.description.trim(),
      highlightSubtext: this.form.highlightSubtext.trim() || '📞 Hubungi untuk harga spesial',
      badge: this.form.badge.trim(),
      featured: this.form.featured,
      comingSoon: this.form.comingSoon,
      scheduleMode: this.form.scheduleMode,
      displayOrder: Number(this.form.displayOrder) || 1,
      isActive: this.form.isActive,
      showOnHome: this.form.showOnHome,
      showOnRegistration: this.form.showOnRegistration,
      categories
    };

    this.isSaving.set(true);

    const request$ = this.isEditMode() && this.form._id
      ? this.classService.updateClass(this.form._id, payload)
      : this.classService.createClass(payload);

    request$.subscribe({
      next: (res) => {
        this.isSaving.set(false);
        this.showModal.set(false);
        this.showSuccess(res.message || 'Konfigurasi kelas berhasil disimpan');
        this.loadClasses();
      },
      error: (err) => {
        this.isSaving.set(false);
        this.showError(err.error?.message || 'Gagal menyimpan kelas');
      }
    });
  }

  // ==================== DELETE ====================

  openDeleteModal(cls: ClassProgram): void {
    this.deletingClass.set(cls);
    this.showDeleteModal.set(true);
  }

  closeDeleteModal(): void {
    if (this.isSaving()) return;
    this.showDeleteModal.set(false);
    this.deletingClass.set(null);
  }

  confirmDelete(): void {
    const target = this.deletingClass();
    if (!target?._id) return;

    this.isSaving.set(true);
    this.classService.deleteClass(target._id).subscribe({
      next: (res) => {
        this.isSaving.set(false);
        this.showDeleteModal.set(false);
        this.deletingClass.set(null);
        this.showSuccess(res.message || 'Kelas berhasil dihapus');
        this.loadClasses();
      },
      error: (err) => {
        this.isSaving.set(false);
        this.showDeleteModal.set(false);
        this.deletingClass.set(null);
        this.showError(err.error?.message || 'Gagal menghapus kelas');
      }
    });
  }

  // ==================== HELPERS ====================

  getScheduleModeLabel(mode: ScheduleMode): string {
    if (mode === 'private') return 'Mode: Private (1-on-1)';
    if (mode === 'semiPrivate') return 'Mode: Semi Private';
    return 'Mode: Group';
  }

  private createEmptyForm(order = 1): EditableClassForm {
    return {
      code: '',
      name: '',
      icon: '🏊',
      categoryLabel: '',
      participants: '',
      duration: '60 menit',
      description: '',
      highlightSubtext: '📞 Hubungi untuk harga spesial',
      badge: '',
      featured: false,
      comingSoon: false,
      scheduleMode: 'private',
      displayOrder: order,
      isActive: true,
      showOnHome: true,
      showOnRegistration: true,
      categories: [
        {
          name: 'Beginner',
          isActive: true,
          description: '',
          ageRange: '6-15 Tahun',
          duration: '60 menit',
          benefitsText: ''
        }
      ]
    };
  }

  private showSuccess(msg: string): void {
    this.errorMessage.set('');
    this.successMessage.set(msg);
    setTimeout(() => {
      if (this.successMessage() === msg) this.successMessage.set('');
    }, 3500);
  }

  private showError(msg: string): void {
    this.successMessage.set('');
    this.errorMessage.set(msg);
    setTimeout(() => {
      if (this.errorMessage() === msg) this.errorMessage.set('');
    }, 5000);
  }
}
