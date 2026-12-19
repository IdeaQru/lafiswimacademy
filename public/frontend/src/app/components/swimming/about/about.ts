import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.scss']
})
export class About {
  statistics = signal([
    { icon: '👨‍👩‍👧‍👦', number: '1.000+', label: 'Siswa Aktif' },
    { icon: '🏆', number: '10+', label: 'Tahun Pengalaman' },
    { icon: '👨‍🏫', number: '15+', label: 'Instruktur Bersertifikat' },
    { icon: '⭐', number: '98%', label: 'Kepuasan Keluarga' }
  ]);

  features = signal([
    {
      icon: '👶',
      title: 'Baby Swimming Program',
      description: 'Program khusus untuk bayi 6 bulan - 3 tahun dengan pendampingan orang tua di kolam air hangat',
      color: 'linear-gradient(135deg, #FFB6C1 0%, #FF69B4 100%)'
    },
    {
      icon: '👨‍🏫',
      title: 'Instruktur Profesional',
      description: 'Tim pelatih bersertifikat PRSI & SSI dengan pengalaman mengajar 5-15 tahun',
      color: 'linear-gradient(135deg, #3b6fad 0%, #6199c4 100%)'
    },
    {
      icon: '💧',
      title: 'Kolam Bersih & Nyaman',
      description: 'Kolam dengan sistem filter modern, air selalu terjaga kebersihannya dan suhu nyaman',
      color: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
    },
    {
      icon: '🏊‍♀️',
      title: 'Program Lengkap',
      description: 'Kelas untuk semua usia dari baby swimming, kids, remaja, hingga dewasa',
      color: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)'
    }
  ]);
  //tahun experience 2022 - tahun saat ini
   getExperienceYears(): number {
    return new Date().getFullYear() - 2022;
  }
  scrollToContact(): void {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
