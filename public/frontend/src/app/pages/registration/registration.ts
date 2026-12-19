// src/app/pages/registration/registration.component.ts

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { ClassProgramService } from '../../services/class-program.service';
import { ClassProgram } from '../../models/class-program.model';
import { Student } from '../../models/student.model';
import Swal from 'sweetalert2';

// ==================== INTERFACES ====================

interface ProgramInfo {
  title: string;
  description: string;
  duration: string;
  participants: string;
  categories: string[];
}

interface TermsCondition {
  id: number;
  title: string;
  content: string;
}

interface RegistrationForm extends Partial<Student> {
  programType?: ProgramType;
  programCategory?: ProgramCategory;
  poolLocation?: string;
  trainingDay?: string;
  knownFrom?: KnownFrom;
  agreedTerms?: boolean;
  agreedNotification?: boolean;
}

// ==================== TYPES ====================

type ProgramCategory = string;
type KnownFrom = 'Instagram' | 'TikTok' | 'Facebook' | 'WhatsApp' | 'Teman/Keluarga' | 'Google' | 'Iklan' | 'Lainnya';
type ProgramType = string;

// ==================== COMPONENT ====================

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './registration.html',
  styleUrls: ['./registration.scss']
})
export class Registration implements OnInit {
  private studentService = inject(StudentService);
  private classProgramService = inject(ClassProgramService);
  private router = inject(Router);

  isLoading = false;
  currentStep = 1;
  totalSteps = 4;

  // ==================== PROGRAM CONFIGURATION (DINAMIS DARI ADMIN) ====================
  registrationPrograms = this.classProgramService.registrationClasses;
  homePrograms = this.classProgramService.homeClasses;

  // ==================== TERMS & CONDITIONS ====================

  termsAndConditions: TermsCondition[] = [
    {
      id: 1,
      title: 'Persyaratan Pakaian & Perlengkapan',
      content: 'Memakai pakaian renang, membawa kacamata renang sendiri, wajib memakai Popok Berenang (Khusus Baby Swim).'
    },
    {
      id: 2,
      title: 'Kebijakan Keterlambatan',
      content: 'Jika ada keterlambatan wajib menghubungi admin, agar ada tambahan waktu di pertemuan berikutnya. Jika saat keterlambatan tidak ada konfirmasi, maka tidak ada tambahan waktu di pertemuan berikutnya.'
    },
    {
      id: 3,
      title: 'Syarat Tambahan Waktu',
      content: 'Tambahan waktu berlaku jika ada keterlambatan kedatangan dengan ijin dan cuaca buruk (hujan deras) diluar dari hal yang dijelaskan tersebut maka tidak ada tambahan waktu.'
    },
    {
      id: 4,
      title: 'Kewajiban Siswa Monthly',
      content: 'Untuk siswa Monthly wajib mengikuti kelas 4x/8x pertemuan dalam 30 Hari/1 bulan.'
    },
    {
      id: 5,
      title: 'Kebijakan Jadwal & Pembayaran',
      content: 'Bila sudah menentukan jadwal dan melakukan pembayaran, maka jadwal tidak dapat dirubah dan pembayaran tidak dapat dikembalikan.'
    },
    {
      id: 6,
      title: 'Konfirmasi Ketidakhadiran',
      content: 'Jika ada ijin / tidak masuk wajib konfirmasi 2 jam sebelumnya, agar mendapat jadwal di lain hari nya (Untuk siswa Monthly).'
    },
    {
      id: 7,
      title: 'Hukuman Ketidakhadiran Tanpa Konfirmasi',
      content: 'Jika tidak ada konfirmasi maka jadwal pada hari itu hangus dan tidak dapat di ganti di lain hari (Untuk siswa Monthly).'
    },
    {
      id: 8,
      title: 'Metode & Rekening Pembayaran',
      content: 'Pembayaran hanya melalui rekening A.n Luthfi Dwi Agus - (BNI *524594293*)  - (BCA  673-309-9459 ). Transfer pembayaran selain pada nomer dan nama rekening tersebut, pihak kami tidak bertanggung jawab atas segala penipuan yang mengatas namakan LAFI Swimming Academy.'
    }
  ];

  // ==================== CONFIGURATION ARRAYS ====================

  trainingDays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu', 'Fleksibel'];

  poolLocations = [
    'Jl. Raya Lidah Kulon No.309 (Utama)',
    'Lokasi Cabang (Jika tersedia)'
  ];

  knownFromSources: KnownFrom[] = [
    'Instagram',
    'TikTok',
    'Facebook',
    'WhatsApp',
    'Teman/Keluarga',
    'Google',
    'Iklan',
    'Lainnya'
  ];

  // ==================== FORM DATA ====================

  studentForm: RegistrationForm = {
    studentId: this.generateStudentId(),
    fullName: '',
    shortName: '',
    dateOfBirth: new Date(),
    gender: 'Laki-laki',
    parentName: '',
    phone: '',
    email: '',
    address: '',
    programType: 'private',
    programCategory: undefined as ProgramCategory | undefined,
    poolLocation: '',
    trainingDay: '',
    healthCondition: '',
    allergies: '',
    knownFrom: undefined as KnownFrom | undefined,
    agreedTerms: false,
    agreedNotification: false,
    registrationDate: new Date(),
    status: 'Aktif'
  };

  selectedFile: File | null = null;
  photoPreview: string | null = null;
  expandedTerms = new Set<number>();

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.classProgramService.loadPublicClasses().subscribe(() => {
      const available = this.registrationPrograms();
      if (available.length > 0 && !available.some(p => p.code === this.studentForm.programType)) {
        this.studentForm.programType = available[0].code;
        this.studentForm.programCategory = undefined;
      }
    });
  }

  // ==================== TERMS & CONDITIONS METHODS ====================

  toggleTermExpand(termId: number): void {
    if (this.expandedTerms.has(termId)) {
      this.expandedTerms.delete(termId);
    } else {
      this.expandedTerms.add(termId);
    }
  }

  isTermExpanded(termId: number): boolean {
    return this.expandedTerms.has(termId);
  }

  openTermsModal(): void {
    const termsHTML = this.buildTermsHTML();

    Swal.fire({
      title: '📜 Syarat & Ketentuan Lengkap',
      html: termsHTML,
      width: '90%',
      confirmButtonText: 'Tutup',
      confirmButtonColor: '#4a90e2',
      allowOutsideClick: false,
      didOpen: (modalElement) => {
        const htmlContainer = modalElement.querySelector('.swal2-html-container') as HTMLElement;
        if (htmlContainer) {
          htmlContainer.style.textAlign = 'left';
          htmlContainer.style.maxHeight = '70vh';
          htmlContainer.style.overflowY = 'auto';
          htmlContainer.style.padding = '0';
        }

        const styleSheet = document.createElement('style');
        styleSheet.textContent = `
          .swal2-html-container {
            max-height: 70vh !important;
            overflow-y: auto !important;
          }
          .swal2-html-container::-webkit-scrollbar {
            width: 6px;
          }
          .swal2-html-container::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }
          .swal2-html-container::-webkit-scrollbar-thumb {
            background: #4a90e2;
            border-radius: 10px;
          }
          .swal2-html-container::-webkit-scrollbar-thumb:hover {
            background: #357abd;
          }
        `;
        document.head.appendChild(styleSheet);
      }
    });
  }

  private buildTermsHTML(): string {
    let html = '<div class="terms-content" style="text-align: left; font-size: 14px; padding: 0;">';

    this.termsAndConditions.forEach((term, index) => {
      html += `
        <div style="margin-bottom: 15px; padding: 12px 15px; border-left: 3px solid #4a90e2; background-color: #f9f9f9; border-radius: 4px;">
          <strong style="color: #4a90e2; font-size: 15px;">Poin ${index + 1}: ${this.escapeHtml(term.title)}</strong>
          <p style="margin: 8px 0 0 0; color: #555; line-height: 1.5; font-size: 13px;">
            ${this.escapeHtml(term.content)}
          </p>
        </div>
      `;
    });

    html += '</div>';
    return html;
  }

  private escapeHtml(text: string): string {
    const map: { [key: string]: string } = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, (char) => map[char]);
  }

  // ==================== PROGRAM MANAGEMENT METHODS ====================

  private getSelectedProgram(): ClassProgram | undefined {
    const code = this.studentForm.programType;
    if (!code) return undefined;
    return this.registrationPrograms().find(p => p.code === code)
      || this.classProgramService.findByCode(code);
  }

  getAvailableCategories(): string[] {
    const prog = this.getSelectedProgram();
    if (!prog) return [];
    return (prog.categories || [])
      .filter(c => c.isActive !== false)
      .map(c => c.name);
  }

  getProgramTitle(): string {
    const prog = this.getSelectedProgram();
    if (!prog) return '';
    return prog.categoryLabel ? `${prog.name} - ${prog.categoryLabel}` : prog.name;
  }

  getProgramDescription(): string {
    return this.getSelectedProgram()?.description || '';
  }

  getProgramDuration(): string {
    return this.getSelectedProgram()?.duration || '60 menit';
  }

  getProgramParticipants(): string {
    const prog = this.getSelectedProgram();
    return prog?.participants || prog?.categoryLabel || '-';
  }

  getInfoCardClass(code: string): string {
    if (code === 'baby') return 'info-card baby';
    if (code === 'private') return 'info-card private';
    if (code === 'semiPrivate') return 'info-card semi-private';
    if (code === 'group') return 'info-card group';
    return 'info-card private';
  }

  onProgramTypeChange(): void {
    this.studentForm.programCategory = undefined;
  }

  // ==================== PHOTO UPLOAD METHODS ====================

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.match(/image\/(jpeg|jpg|png|gif|webp)/)) {
      Swal.fire({
        icon: 'error',
        title: 'Format Tidak Valid',
        text: 'Gunakan format JPEG, PNG, GIF, atau WEBP',
        confirmButtonColor: '#4a90e2'
      });
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      Swal.fire({
        icon: 'error',
        title: 'Ukuran Terlalu Besar',
        text: 'Maksimal ukuran file 5MB',
        confirmButtonColor: '#4a90e2'
      });
      event.target.value = '';
      return;
    }

    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.photoPreview = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  clearPhoto(): void {
    this.selectedFile = null;
    this.photoPreview = null;
  }

  // ==================== NAVIGATION METHODS ====================

  nextStep(): void {
    if (this.validateCurrentStep()) {
      if (this.currentStep < this.totalSteps) {
        this.currentStep++;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }

  prevStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // ==================== VALIDATION METHODS ====================

  validateCurrentStep(): boolean {
    switch (this.currentStep) {
      case 1:
        return this.validateStep1();
      case 2:
        return this.validateStep2();
      case 3:
        return this.validateStep3();
      case 4:
        return this.validateStep4();
      default:
        return false;
    }
  }

  private validateStep1(): boolean {
    if (!this.studentForm.fullName || this.studentForm.fullName.trim() === '') {
      this.showError('Nama lengkap harus diisi');
      return false;
    }
      if (!this.studentForm.shortName || this.studentForm.shortName.trim() === '') {
      this.showError('Nama lengkap harus diisi');
      return false;
    }

    if (!this.studentForm.dateOfBirth) {
      this.showError('Tanggal lahir harus diisi');
      return false;
    }

    if (!this.studentForm.gender) {
      this.showError('Jenis kelamin harus dipilih');
      return false;
    }

    return true;
  }

  private validateStep2(): boolean {
    if (!this.studentForm.parentName || this.studentForm.parentName.trim() === '') {
      this.showError('Nama orang tua/wali harus diisi');
      return false;
    }

    if (!this.studentForm.phone || this.studentForm.phone.trim() === '') {
      this.showError('Nomor telepon harus diisi');
      return false;
    }

    const phoneStr = this.studentForm.phone.toString().replace(/\D/g, '');
    if (phoneStr.length < 10 || phoneStr.length > 15) {
      this.showError('Nomor telepon tidak valid (10-15 digit)');
      return false;
    }

    if (!this.studentForm.address || this.studentForm.address.trim() === '') {
      this.showError('Alamat harus diisi');
      return false;
    }

    return true;
  }

  private validateStep3(): boolean {
    if (!this.studentForm.programType || this.studentForm.programType.trim() === '') {
      this.showError('Tipe program harus dipilih');
      return false;
    }

    if (!this.studentForm.programCategory || this.studentForm.programCategory.trim() === '') {
      this.showError('Kategori program harus dipilih');
      return false;
    }

    if (!this.studentForm.poolLocation || this.studentForm.poolLocation.trim() === '') {
      this.showError('Lokasi kolam harus dipilih');
      return false;
    }

    if (!this.studentForm.trainingDay || this.studentForm.trainingDay.trim() === '') {
      this.showError('Hari latihan harus dipilih');
      return false;
    }

    return true;
  }

  private validateStep4(): boolean {
    if (!this.studentForm.knownFrom || this.studentForm.knownFrom.trim() === '') {
      this.showError('Sumber informasi harus dipilih');
      return false;
    }

    if (!this.studentForm.agreedTerms) {
      this.showError('Anda harus menyetujui Syarat & Ketentuan terlebih dahulu');
      return false;
    }

    return true;
  }

  // ==================== SUBMIT METHODS ====================

  isSubmitDisabled(): boolean {
    return !this.studentForm.agreedTerms || this.isLoading;
  }

  submitRegistration(): void {
    if (!this.validateCurrentStep()) {
      return;
    }

    Swal.fire({
      title: 'Konfirmasi Pendaftaran',
      html: `
        <div style="text-align: left;">
          <p>Apakah data berikut sudah benar?</p>
          <p><strong>Nama:</strong> ${this.studentForm.fullName}</p>
          <p><strong>Program:</strong> ${this.getProgramTitle()}</p>
          <p><strong>Kategori:</strong> ${this.studentForm.programCategory}</p>
          <p><strong>Durasi:</strong> ${this.getProgramDuration()}</p>
          <p><strong>Lokasi:</strong> ${this.studentForm.poolLocation}</p>
          <p><strong>Hari Latihan:</strong> ${this.studentForm.trainingDay}</p>
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#4a90e2',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Ya, Daftar Sekarang',
      cancelButtonText: 'Cek Lagi'
    }).then((result) => {
      if (result.isConfirmed) {
        this.processRegistration();
      }
    });
  }

  private processRegistration(): void {
    this.isLoading = true;

    Swal.fire({
      title: 'Memproses Pendaftaran...',
      html: 'Mohon tunggu sebentar',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    const formattedData: Partial<Student> = {
      studentId: this.studentForm.studentId,
      fullName: this.studentForm.fullName?.trim(),
      shortName:this.studentForm.shortName?.trim(),
      dateOfBirth: new Date(this.studentForm.dateOfBirth!).toISOString().split('T')[0],
      gender: this.studentForm.gender as 'Laki-laki' | 'Perempuan',
      parentName: this.studentForm.parentName?.trim(),
      phone: this.studentForm.phone?.toString().trim(),
      email: this.studentForm.email?.trim() || undefined,
      address: this.studentForm.address?.trim(),
      programType: this.studentForm.programType as ProgramType,
      programCategory: this.studentForm.programCategory as ProgramCategory,
      poolLocation: this.studentForm.poolLocation as string,
      trainingDay: this.studentForm.trainingDay as string,
      healthCondition: this.studentForm.healthCondition?.trim() || undefined,
      allergies: this.studentForm.allergies?.trim() || undefined,
      knownFrom: this.studentForm.knownFrom as KnownFrom,
      registrationDate: new Date().toISOString().split('T')[0],
      status: 'Aktif'
    };

    console.log('📤 Sending student data:', formattedData);

    this.studentService.createStudent(formattedData as Student).subscribe({
      next: (student) => {
        console.log('✅ Student created:', student);

        if (this.selectedFile && student._id) {
          this.uploadPhoto(student._id, student);
        } else {
          this.openWhatsApp(student);
        }
      },
      error: (error) => {
        console.error('❌ Registration error:', error);
        this.isLoading = false;

        let errorMessage = 'Terjadi kesalahan. Silakan coba lagi.';

        if (error.error?.errors) {
          if (Array.isArray(error.error.errors)) {
            errorMessage = error.error.errors.join(', ');
          } else {
            errorMessage = error.error.errors;
          }
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        } else if (error.message) {
          errorMessage = error.message;
        }

        Swal.fire({
          icon: 'error',
          title: 'Pendaftaran Gagal',
          html: `<p>${errorMessage}</p>`,
          confirmButtonColor: '#4a90e2'
        });
      }
    });
  }

  private uploadPhoto(studentId: string, student: Student): void {
    if (!this.selectedFile) {
      this.openWhatsApp(student);
      return;
    }

    this.studentService.uploadPhoto(studentId, this.selectedFile).subscribe({
      next: () => {
        console.log('✅ Photo uploaded successfully');
        this.openWhatsApp(student);
      },
      error: (error) => {
        console.error('❌ Photo upload error:', error);
        this.openWhatsApp(student);
      }
    });
  }

  // ==================== WHATSAPP METHODS ====================

  private openWhatsApp(student: Student): void {
    this.isLoading = false;

    const message = this.buildStudentMessage(student);
    const lafiPhone = '6282140044677';

    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${lafiPhone}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;

    console.log('📱 Opening WhatsApp');

    Swal.fire({
      icon: 'success',
      title: 'Pendaftaran Berhasil! 🎉',
      html: `
        <div style="text-align: center;">
          <p>Selamat datang <strong>${student.fullName}</strong>!</p>
          <p style="margin: 15px 0;">ID Siswa: <strong style="color: #4a90e2;">${student.studentId}</strong></p>
          <p style="margin: 10px 0; color: #666;"><strong>Program:</strong> ${this.studentForm.programCategory}</p>
          <p style="margin: 10px 0; color: #666;"><strong>Durasi:</strong> ${this.getProgramDuration()}</p>
          
          <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 15px 0; color: #856404;">
            <strong>📞 Langkah Selanjutnya:</strong>
            <p style="margin: 10px 0; font-size: 14px;">
              Hubungi admin Lafi Swimming Academy via WhatsApp untuk:
            </p>
            <ul style="text-align: left; display: inline-block; margin: 10px 0;">
              <li>✓ Konsultasi program yang sesuai</li>
              <li>✓ Jadwal kelas yang fleksibel</li>
              <li>✓ Informasi harga dan paket</li>
              <li>✓ Proses pendaftaran lanjutan</li>
            </ul>
          </div>
          
          <p style="font-size: 14px; color: #666; margin-top: 15px;">
            Admin kami siap membantu Anda mendapatkan pengalaman terbaik
          </p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonColor: '#25D366',
      cancelButtonColor: '#4a90e2',
      confirmButtonText: '💬 Chat WhatsApp Admin Lafi',
      cancelButtonText: 'Kembali ke Beranda'
    }).then((result) => {
      if (result.isConfirmed) {
        window.open(whatsappUrl, '_blank');
      }
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 500);
    });
  }

  private buildStudentMessage(student: Student): string {
    return `Halo Admin Lafi Swimming Academy! 👋

Saya telah menyelesaikan pendaftaran online dan ingin berkonsultasi lebih lanjut.

*📋 DATA SISWA:*
👤 Nama: ${student.fullName}
🎂 Tanggal Lahir: ${this.formatDate(student.dateOfBirth)}
👶 Umur: ${this.calculateAge()} tahun
🧬 Jenis Kelamin: ${student.gender}
📞 Kontak: ${student.phone}

*👨‍👩‍👧 DATA ORANG TUA/WALI:*
Nama: ${student.parentName}
Alamat: ${student.address}

*🏊 PROGRAM YANG DIMINATI:*
Program: ${this.getProgramTitle()}
Kategori: ${student.programCategory}
Hari Pilihan: ${student.trainingDay}
Lokasi: ${student.poolLocation}

*🏥 INFORMASI KESEHATAN:*
Kondisi: ${student.healthCondition || '-'}
Alergi: ${student.allergies || '-'}

*💬 SAYA INGIN BERKONSULTASI TENTANG:*
1️⃣ Konfirmasi jadwal yang sesuai
2️⃣ Informasi harga dan paket
3️⃣ Proses pendaftaran lanjutan
4️⃣ Pertanyaan tambahan

Terima kasih. Saya menunggu respons dari admin Lafi Swimming Academy. 🙏`;
  }

  private formatDate(date: Date | string | undefined): string {
    if (!date) return '-';
    const d = new Date(date);
    return d.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  // ==================== UTILITY METHODS ====================

  private showError(message: string): void {
    Swal.fire({
      icon: 'warning',
      title: 'Perhatian',
      text: message,
      confirmButtonColor: '#4a90e2'
    });
  }

  private generateStudentId(): string {
    const prefix = 'LS';
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}${year}${month}${random}`;
  }

  calculateAge(): number {
    if (!this.studentForm.dateOfBirth) return 0;

    const today = new Date();
    const birthDate = new Date(this.studentForm.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return Math.max(0, age);
  }

  backToHome(): void {
    this.router.navigate(['/']);
  }
}
