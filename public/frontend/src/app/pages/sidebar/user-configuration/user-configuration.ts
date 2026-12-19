import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User, CoachPopulated } from '../../../services/user.service';
import { CoachService } from '../../../services/coach.service';
import { Coach } from '../../../models/coach.model';
import { Subject, takeUntil } from 'rxjs';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@Component({
  selector: 'app-user-configuration',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSelectModule,
    MatFormFieldModule],
  templateUrl: './user-configuration.html',
  styleUrls: ['./user-configuration.scss']
})
export class UserConfiguration implements OnInit, OnDestroy {
  users = signal<User[]>([]);
  coaches = signal<Coach[]>([]);
  isLoading = signal(false);

  private destroy$ = new Subject<void>();

  newUser = signal({
    username: '',
    email: '',
    phone: '',
    fullName: '',
    role: 'admin',
    password: '',
    coachId: ''
  });

  editingUserId: string | null = null;

  editForm = {
    username: '',
    email: '',
    phone: '',
    fullName: '',
    role: '',
    coachId: ''
  };

  resetPasswordUserId: string | null = null;
  newPassword = '';

  successMessage = signal('');
  errorMessage = signal('');

  constructor(
    private userService: UserService,
    private coachService: CoachService
  ) {}

  ngOnInit() {
    this.loadUsers();
    this.loadCoaches();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadUsers() {
    this.isLoading.set(true);
    this.userService.getUsers()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          const users = response.success ? response.data : [];
          this.users.set(users);
          this.isLoading.set(false);
        },
        error: () => {
          this.errorMessage.set('Gagal memuat data user');
          this.isLoading.set(false);
        }
      });
  }

  loadCoaches(): void {
    this.coachService.getAllCoachesSimple()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (coaches: Coach[]) => {
          const activeCoaches = coaches.filter(c => c.status === 'Aktif');
          this.coaches.set(activeCoaches);
        },
        error: () => {
          this.coaches.set([]);
        }
      });
  }

  addUser() {
    const user = this.newUser();

    if (!user.username || !user.email || !user.password) {
      this.errorMessage.set('Username, Email, dan Password wajib diisi');
      this.successMessage.set('');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) {
      this.errorMessage.set('Format email tidak valid');
      this.successMessage.set('');
      return;
    }

    if (user.password.length < 6) {
      this.errorMessage.set('Password minimal 6 karakter');
      this.successMessage.set('');
      return;
    }

    if (user.role === 'coach' && !user.coachId) {
      this.errorMessage.set('Untuk role Coach, harus memilih data pelatih');
      this.successMessage.set('');
      return;
    }

    this.isLoading.set(true);
    this.userService.createUser(user).subscribe({
      next: () => {
        this.successMessage.set('User berhasil ditambahkan');
        this.errorMessage.set('');
        this.newUser.set({
          username: '',
          email: '',
          phone: '',
          fullName: '',
          role: 'admin',
          password: '',
          coachId: ''
        });
        this.loadUsers();
      },
      error: (err: any) => {
        this.errorMessage.set(err.error?.message || 'Gagal menambahkan user');
        this.successMessage.set('');
        this.isLoading.set(false);
      }
    });
  }

  startEditUser(user: User) {
    this.editingUserId = user._id!;
    let coachId = '';
    if (user.coachId) {
      if (typeof user.coachId === 'object') {
        coachId = (user.coachId as CoachPopulated)._id || '';
      } else {
        coachId = user.coachId as string;
      }
    }
    this.editForm = {
      username: user.username,
      email: user.email || '',
      phone: user.phone || '',
      fullName: user.fullName || '',
      role: user.role,
      coachId: coachId
    };
    this.successMessage.set('');
    this.errorMessage.set('');
  }

  cancelEdit() {
    this.editingUserId = null;
    this.editForm = {
      username: '',
      email: '',
      phone: '',
      fullName: '',
      role: '',
      coachId: ''
    };
  }

  saveEdit() {
    if (!this.editingUserId) return;

    if (!this.editForm.username || !this.editForm.email) {
      this.errorMessage.set('Username dan Email wajib diisi');
      this.successMessage.set('');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.editForm.email)) {
      this.errorMessage.set('Format email tidak valid');
      this.successMessage.set('');
      return;
    }

    if (this.editForm.role === 'coach' && !this.editForm.coachId) {
      this.errorMessage.set('Untuk role Coach, harus memilih data pelatih');
      this.successMessage.set('');
      return;
    }

    this.isLoading.set(true);
    this.userService.updateUser(this.editingUserId, this.editForm).subscribe({
      next: () => {
        this.successMessage.set('User berhasil diupdate');
        this.errorMessage.set('');
        this.editingUserId = null;
        this.editForm = {
          username: '',
          email: '',
          phone: '',
          fullName: '',
          role: '',
          coachId: ''
        };
        this.loadUsers();
      },
      error: (err: any) => {
        this.errorMessage.set(err.error?.message || 'Gagal mengupdate user');
        this.successMessage.set('');
        this.isLoading.set(false);
      }
    });
  }

  deleteUser(userId: string, username: string) {
    if (!confirm(`Apakah Anda yakin ingin menghapus user "${username}"?`)) return;

    this.isLoading.set(true);
    this.userService.deleteUser(userId).subscribe({
      next: () => {
        this.successMessage.set('User berhasil dihapus');
        this.errorMessage.set('');
        this.loadUsers();
      },
      error: (err: any) => {
        this.errorMessage.set(err.error?.message || 'Gagal menghapus user');
        this.successMessage.set('');
        this.isLoading.set(false);
      }
    });
  }

  startResetPassword(userId: string) {
    this.resetPasswordUserId = userId;
    this.newPassword = '';
    this.successMessage.set('');
    this.errorMessage.set('');
  }

  cancelResetPassword() {
    this.resetPasswordUserId = null;
    this.newPassword = '';
  }

  resetPassword() {
    if (!this.newPassword) {
      this.errorMessage.set('Password baru harus diisi');
      this.successMessage.set('');
      return;
    }

    if (this.newPassword.length < 6) {
      this.errorMessage.set('Password minimal 6 karakter');
      this.successMessage.set('');
      return;
    }

    if (!this.resetPasswordUserId) return;

    this.isLoading.set(true);
    this.userService.resetPassword(this.resetPasswordUserId, this.newPassword).subscribe({
      next: () => {
        this.successMessage.set('Password berhasil di-reset');
        this.errorMessage.set('');
        this.resetPasswordUserId = null;
        this.newPassword = '';
        this.isLoading.set(false);
      },
      error: (err: any) => {
        this.errorMessage.set(err.error?.message || 'Gagal reset password');
        this.successMessage.set('');
        this.isLoading.set(false);
      }
    });
  }

  getCoachName(coachIdOrObject: string | CoachPopulated | undefined): string {
    if (!coachIdOrObject) return '-';
    if (typeof coachIdOrObject === 'object') {
      return (coachIdOrObject as CoachPopulated).fullName || '-';
    }
    const coach = this.coaches().find(c => c._id === coachIdOrObject);
    return coach?.fullName || '-';
  }

  getRoleLabel(role: string): string {
    const roleMap: { [key: string]: string } = {
      'admin': 'Admin',
      'superadmin': 'Super Admin',
      'coach': 'Coach',
      'staff': 'Staff',
      'user': 'User'
    };
    return roleMap[role] || role;
  }
}
