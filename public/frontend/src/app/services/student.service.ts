// frontend/src/app/services/student.service.ts - COMPLETE WITH PAGINATION

import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { Student } from '../models/student.model';
import { environment } from '../../environments/environment';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  count?: number;
  error?: string;
}

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

interface StudentsResponse {
  success: boolean;
  data: any[];
  stats?: {  // ✅ ADD stats property
    total: number;
    active: number;
    inactive: number;
    onLeave: number;
    paymentStats: {
      lunas: number;
      belumBayar: number;
      cicilan: number;
    };
  };
  pagination: PaginationInfo;
  meta: {
    sortBy: string;
    order: string;
    timestamp: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiUrl = `${environment.apiUrl}/students`;
  
  // ✅ Subject untuk trigger refresh
  private refreshSubject = new BehaviorSubject<void>(undefined);
  public refresh$ = this.refreshSubject.asObservable();

  constructor(private http: HttpClient) {
    console.log('📚 [STUDENT SERVICE] Initialized');
  }

  // ==================== GET STUDENTS WITH PAGINATION ====================

  /**
   * ✅ Get all students WITH pagination & training count
   */
  getStudents(
    page: number = 1,
    limit: number = 10,
    status: string = 'Semua',
    search: string = '',
    sortBy: string = 'createdAt',
    order: 'asc' | 'desc' = 'desc',
    sessionFilter: '' | 'low' = ''
  ): Observable<StudentsResponse> {
    // console.log('📋 [STUDENT SERVICE] Getting students with pagination:', {
    //   page,
    //   limit,
    //   status,
    //   search,
    //   sortBy,
    //   order
    // });

    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString())
      .set('sortBy', sortBy)
      .set('order', order);

    if (status && status !== 'Semua') {
      params = params.set('status', status);
    }

    if (search && search.trim()) {
      params = params.set('search', search.trim());
    }

    // ✅ 'low' = hanya siswa yang sisa sesinya hampir habis
    if (sessionFilter) {
      params = params.set('sessionFilter', sessionFilter);
    }

    return this.http.get<StudentsResponse>(this.apiUrl, { params })
      .pipe(
        tap(response => {
          console.log('📡 Students response:', {
            count: response.data?.length || 0,
            pagination: response.pagination
          });
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Get single student by ID
   */
  getStudentById(id: string): Observable<Student> {
    console.log('👤 [STUDENT SERVICE] Getting student:', id);
    
    return this.http.get<ApiResponse<Student>>(`${this.apiUrl}/${id}`)
      .pipe(
        map(response => {
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Student not found');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  // ==================== CREATE STUDENT ====================

  /**
   * ✅ Create student
   */
  createStudent(student: any): Observable<Student> {
    console.log('📝 [STUDENT SERVICE] Creating student:', student.fullName);
    
    return this.http.post<ApiResponse<Student>>(this.apiUrl, student)
      .pipe(
        tap(response => {
          console.log('✅ Student created:', response.data);
          this.triggerRefresh();
        }),
        map(response => {
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Failed to create student');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  // ==================== UPDATE STUDENT ====================

  /**
   * ✅ Update student
   */
  updateStudent(id: string, student: any): Observable<Student> {
    console.log('✏️ [STUDENT SERVICE] Updating student:', id);
    
    return this.http.put<ApiResponse<Student>>(`${this.apiUrl}/${id}`, student)
      .pipe(
        tap(response => {
          console.log('✅ Student updated:', response.data);
          this.triggerRefresh();
        }),
        map(response => {
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Failed to update student');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  // ==================== DELETE STUDENT ====================

  /**
   * ✅ Delete student
   */
  deleteStudent(id: string): Observable<void> {
    console.log('🗑️ [STUDENT SERVICE] Deleting student:', id);
    
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}`)
      .pipe(
        tap(() => {
          console.log('✅ Student deleted');
          this.triggerRefresh();
        }),
        map(() => undefined),
        catchError(this.handleError)
      );
  }

  // ==================== PHOTO MANAGEMENT ====================

  /**
   * ✅ Upload photo
   */
  uploadPhoto(studentId: string, file: File): Observable<Student> {
    console.log('📸 [STUDENT SERVICE] Uploading photo for:', studentId);

    const formData = new FormData();
    formData.append('photo', file);

    return this.http.post<ApiResponse<Student>>(`${this.apiUrl}/${studentId}/photo`, formData)
      .pipe(
        tap(response => {
          console.log('✅ Photo uploaded');
          this.triggerRefresh();
        }),
        map(response => {
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Failed to upload photo');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Delete photo
   */
  deletePhoto(studentId: string): Observable<Student> {
    console.log('🗑️ [STUDENT SERVICE] Deleting photo for:', studentId);
    
    return this.http.delete<ApiResponse<Student>>(`${this.apiUrl}/${studentId}/photo`)
      .pipe(
        tap(response => {
          console.log('✅ Photo deleted');
          this.triggerRefresh();
        }),
        map(response => {
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Failed to delete photo');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  // ==================== SEARCH & FILTER ====================

  /**
   * ✅ Quick search students (max 20 results)
   */
  searchStudents(query: string): Observable<Student[]> {
    if (!query || query.trim().length < 2) {
      return throwError(() => new Error('Search query must be at least 2 characters'));
    }

    console.log('🔍 [STUDENT SERVICE] Searching:', query);
    
    return this.http.get<ApiResponse<Student[]>>(`${this.apiUrl}/search`, {
      params: { q: query.trim() }
    })
      .pipe(
        map(response => response.success && response.data ? response.data : []),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Filter by status
   */
  filterByStatus(status: string): Observable<Student[]> {
    console.log('🔍 [STUDENT SERVICE] Filtering by status:', status);
    
    return this.http.get<ApiResponse<Student[]>>(`${this.apiUrl}/filter`, {
      params: { status }
    })
      .pipe(
        map(response => response.success && response.data ? response.data : []),
        catchError(this.handleError)
      );
  }

  // ==================== STATISTICS ====================

  /**
   * ✅ Get student statistics
   */
  getStudentStats(): Observable<any> {
    console.log('📊 [STUDENT SERVICE] Getting statistics');
    
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/stats`)
      .pipe(
        map(response => response.success && response.data ? response.data : null),
        catchError(this.handleError)
      );
  }

  // ==================== TRAINING COUNT ====================

  /**
   * ✅ Get training count bulan ini
   */
  getTrainingCountThisMonth(studentId: string): Observable<number> {
    console.log('📊 [STUDENT SERVICE] Getting training count:', studentId);
    
    return this.http.get<ApiResponse<{ count: number }>>(`${this.apiUrl}/${studentId}/training-count`)
      .pipe(
        map(response => {
          if (response.success && response.data) {
            return response.data.count || 0;
          }
          return 0;
        }),
        catchError(() => {
          console.warn('⚠️ Failed to get training count, returning 0');
          return throwError(() => new Error('Failed to get training count'));
        })
      );
  }

  /**
   * ✅ Reset training count
   */
  resetTrainingCount(studentId: string): Observable<any> {
    console.log('🔄 [STUDENT SERVICE] Resetting training count:', studentId);
    
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/${studentId}/reset-training-count`, {})
      .pipe(
        tap(() => {
          console.log('✅ Training count reset');
          this.triggerRefresh();
        }),
        map(response => {
          if (!response.success) {
            throw new Error(response.message || 'Failed to reset training count');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  // ==================== PAYMENTS ====================

  /**
   * ✅ Get payments by student ID
   */
  getPaymentsByStudentId(studentId: string): Observable<any[]> {
    console.log('💳 [STUDENT SERVICE] Getting payments:', studentId);
    
    return this.http.get<ApiResponse<any[]>>(`${this.apiUrl}/${studentId}/payments`)
      .pipe(
        map(response => response.success && response.data ? response.data : []),
        catchError(error => {
          console.error('❌ Error getting payments:', error);
          return throwError(() => new Error('Failed to get payments'));
        })
      );
  }
  getAllStudentsSimple(): Observable<Student[]> {
    console.log('📋 [STUDENT SERVICE] Getting all students (simple list)');
    
    return this.getStudents(1, 1000, 'Aktif', '', 'fullName', 'asc')
      .pipe(
        map(response => response.data || []),
        tap(students => {
          console.log(`✅ Loaded ${students.length} students (simple)`);
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Add payment (via Payment collection service)
   */
  addPaymentToCollection(data: any): Observable<any> {
    console.log('💳 [STUDENT SERVICE] Adding payment:', data);
    
    return this.http.post<ApiResponse<any>>(`${environment.apiUrl}/payments`, data)
      .pipe(
        tap(() => {
          console.log('✅ Payment added');
          this.triggerRefresh();
        }),
        map(response => {
          if (!response.success) {
            throw new Error(response.message || 'Failed to add payment');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Delete payment
   */
  deletePaymentFromCollection(paymentId: string): Observable<void> {
    console.log('🗑️ [STUDENT SERVICE] Deleting payment:', paymentId);
    
    return this.http.delete<ApiResponse<void>>(`${environment.apiUrl}/payments/${paymentId}`)
      .pipe(
        tap(() => {
          console.log('✅ Payment deleted');
          this.triggerRefresh();
        }),
        map(() => undefined),
        catchError(this.handleError)
      );
  }

  // ==================== WHATSAPP REMINDER ====================

  /**
   * ✅ Send payment reminder
   */
  sendPaymentReminder(studentId: string, data: any): Observable<any> {
    console.log('📱 [STUDENT SERVICE] Sending reminder:', studentId);
    
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/${studentId}/send-reminder`, data)
      .pipe(
        tap(response => {
          console.log('✅ Reminder sent:', response);
        }),
        map(response => {
          if (!response.success) {
            throw new Error(response.message || 'Failed to send reminder');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  // ==================== HELPERS ====================

  /**
   * ✅ Trigger refresh untuk subscribers
   */
  triggerRefresh(): void {
    console.log('🔄 [STUDENT SERVICE] Triggering refresh');
    this.refreshSubject.next();
  }

  /**
   * ✅ Handle HTTP errors
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      console.error('❌ Backend error:', {
        status: error.status,
        statusText: error.statusText,
        body: error.error
      });

      if (error.status === 0) {
        errorMessage = 'Unable to connect to server. Please check if the backend is running.';
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      } else if (error.error?.error) {
        errorMessage = error.error.error;
      } else {
        errorMessage = `Server Error: ${error.status} - ${error.statusText}`;
      }
    }

    console.error('❌ [STUDENT SERVICE] Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
