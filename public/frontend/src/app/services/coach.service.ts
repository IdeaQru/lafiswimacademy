// frontend/src/app/services/coach.service.ts - COMPLETE FIXED

import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { Coach } from '../models/coach.model';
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

export interface CoachesResponse {
  success: boolean;
 data: Coach[];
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
export class CoachService {
  private apiUrl = `${environment.apiUrl}/coaches`;
  
  // ✅ Refresh mechanism
  private refreshSubject = new BehaviorSubject<void>(undefined);
  public refresh$ = this.refreshSubject.asObservable();

  constructor(private http: HttpClient) {
    console.log('🎓 [COACH SERVICE] Initialized');
  }

  /**
   * ✅ Get all coaches WITH pagination
   */
  getCoaches(
    page: number = 1,
    limit: number = 10,
    status: string = 'Semua',
    search: string = '',
    sortBy: string = 'createdAt',
    order: 'asc' | 'desc' = 'desc'
  ): Observable<CoachesResponse> {
    console.log('📋 [COACH SERVICE] Getting coaches with pagination');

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

    return this.http.get<CoachesResponse>(this.apiUrl, { params })
      .pipe(
        tap(response => {
          console.log('📡 Coaches response:', {
            count: response.data?.length || 0,
            pagination: response.pagination
          });
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Get ALL coaches WITHOUT pagination (for dropdowns/selects)
   */
  getAllCoachesSimple(): Observable<Coach[]> {
    console.log('📋 [COACH SERVICE] Getting all coaches (simple list)');
    
    return this.http.get<ApiResponse<Coach[]>>(`${this.apiUrl}/simple`)
      .pipe(
        map(response => {
          if (!response.success || !response.data) {
            return [];
          }
          console.log(`✅ Loaded ${response.data.length} coaches (simple)`);
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Get single coach by ID
   */
  getCoachById(id: string): Observable<Coach> {
    console.log('🔍 [COACH SERVICE] Getting coach by ID:', id);
    
    return this.http.get<ApiResponse<Coach>>(`${this.apiUrl}/${id}`)
      .pipe(
        map(response => {
          if (!response.success || !response.data) {
            throw new Error('Coach not found');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Create new coach
   */
  createCoach(coach: Coach): Observable<Coach> {
    console.log('➕ [COACH SERVICE] Creating coach:', coach.fullName);
    
    return this.http.post<ApiResponse<Coach>>(this.apiUrl, coach)
      .pipe(
        map(response => {
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Failed to create coach');
          }
          console.log('✅ Coach created:', response.data.fullName);
          return response.data;
        }),
        tap(() => this.triggerRefresh()),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Update coach
   */
  updateCoach(id: string, coach: Partial<Coach>): Observable<Coach> {
    console.log('✏️ [COACH SERVICE] Updating coach:', id);
    
    return this.http.put<ApiResponse<Coach>>(`${this.apiUrl}/${id}`, coach)
      .pipe(
        map(response => {
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Failed to update coach');
          }
          console.log('✅ Coach updated:', response.data.fullName);
          return response.data;
        }),
        tap(() => this.triggerRefresh()),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Delete coach
   */
  deleteCoach(id: string): Observable<void> {
    console.log('🗑️ [COACH SERVICE] Deleting coach:', id);
    
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`)
      .pipe(
        tap(() => {
          console.log('✅ Coach deleted');
          this.triggerRefresh();
        }),
        map(() => undefined),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Upload coach photo
   */
  uploadPhoto(coachId: string, file: File): Observable<{ photo: string }> {
    console.log('📸 [COACH SERVICE] Uploading photo for coach:', coachId);
    
    const formData = new FormData();
    formData.append('photo', file);

    return this.http.post<any>(`${this.apiUrl}/${coachId}/photo`, formData)
      .pipe(
        map(response => {
          if (!response.success) {
            throw new Error(response.message || 'Failed to upload photo');
          }
          console.log('✅ Photo uploaded:', response.photo);
          return { photo: response.photo };
        }),
        tap(() => this.triggerRefresh()),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Delete coach photo
   */
  deletePhoto(coachId: string): Observable<Coach> {
    console.log('🗑️ [COACH SERVICE] Deleting photo for coach:', coachId);
    
    return this.http.delete<ApiResponse<Coach>>(`${this.apiUrl}/${coachId}/photo`)
      .pipe(
        map(response => {
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Failed to delete photo');
          }
          console.log('✅ Photo deleted');
          return response.data;
        }),
        tap(() => this.triggerRefresh()),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Get coach statistics
   */
  getCoachStats(): Observable<any> {
    console.log('📊 [COACH SERVICE] Getting statistics');
    
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/stats`)
      .pipe(
        map(response => {
          if (!response.success || !response.data) {
            throw new Error('Failed to get coach statistics');
          }
          console.log('✅ Stats retrieved');
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Search coaches
   */
  searchCoaches(query: string): Observable<Coach[]> {
    console.log('🔍 [COACH SERVICE] Searching coaches:', query);
    
    const params = new HttpParams().set('q', query);
    
    return this.http.get<ApiResponse<Coach[]>>(`${this.apiUrl}/search`, { params })
      .pipe(
        map(response => {
          if (!response.success || !response.data) {
            return [];
          }
          console.log(`✅ Found ${response.data.length} coaches`);
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Filter coaches by status
   */
  filterByStatus(status: string): Observable<Coach[]> {
    console.log('🔍 [COACH SERVICE] Filtering by status:', status);
    
    const params = new HttpParams().set('status', status);
    
    return this.http.get<ApiResponse<Coach[]>>(`${this.apiUrl}/filter`, { params })
      .pipe(
        map(response => {
          if (!response.success || !response.data) {
            return [];
          }
          console.log(`✅ Found ${response.data.length} coaches`);
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Trigger refresh for all subscribers
   */
  triggerRefresh(): void {
    console.log('🔄 [COACH SERVICE] Triggering refresh');
    this.refreshSubject.next();
  }

  /**
   * ✅ Error handler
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
    
    console.error('❌ [COACH SERVICE] Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
