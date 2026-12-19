import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Schedule, ScheduleFilter, ReminderSettings, SchedulePayload, ScheduleResponse } from '../models/schedule.model';

// Response interfaces to match backend
interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  count?: number;
}

interface ConflictResponse {
  success: boolean;
  hasConflict: boolean;
  count: number;
  conflicts: Schedule[];
}

interface ReminderResponse {
  success: boolean;
  message: string;
  data?: {
    recipient: string;
    recipientName: string;
    sentAt: Date;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ScheduleService {
  private apiUrl = `${environment.apiUrl}/schedules`;

  constructor(private http: HttpClient) {}
// Di dalam ScheduleService
triggerManualReminder(type: 'daily' | 'weekly'): Observable<any> {
  return this.http.post(`${this.apiUrl}/recap/manual`, { type });
}

  // Get all schedules with filters
  getSchedules(filter?: ScheduleFilter): Observable<Schedule[]> {
    let params = new HttpParams();
    
    if (filter) {
      if (filter.date) {
        params = params.set('date', filter.date.toString());
      }
      if (filter.coachId) {
        params = params.set('coachId', filter.coachId);
      }
      if (filter.studentId) {
        params = params.set('studentId', filter.studentId);
      }
      if (filter.program) {
        params = params.set('program', filter.program);
      }
      if (filter.status) {
        params = params.set('status', filter.status);
      }
    }

    return this.http.get<ApiResponse<Schedule[]>>(this.apiUrl, { params })
      .pipe(
        map(response => response.data || []),
        catchError(this.handleError)
      );
  }

  // Get schedule by ID
  getScheduleById(id: string): Observable<Schedule> {
    return this.http.get<ApiResponse<Schedule>>(`${this.apiUrl}/${id}`)
      .pipe(
        map(response => {
          if (!response.data) {
            throw new Error('Schedule not found');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }



  // Get schedules by coach
  getSchedulesByCoach(coachId: string): Observable<Schedule[]> {
    return this.http.get<ApiResponse<Schedule[]>>(`${this.apiUrl}/coach/${coachId}`)
      .pipe(
        map(response => response.data || []),
        catchError(this.handleError)
      );
  }

  // Get schedules by student
  getSchedulesByStudent(studentId: string): Observable<Schedule[]> {
    return this.http.get<ApiResponse<Schedule[]>>(`${this.apiUrl}/student/${studentId}`)
      .pipe(
        map(response => response.data || []),
        catchError(this.handleError)
      );
  }

  // Create new schedule
  createSchedule(payload: SchedulePayload): Observable<ScheduleResponse> {
    console.log('📤 Creating schedule:', payload);
    
    return this.http.post<ScheduleResponse>(`${this.apiUrl}`, payload);
  }
 /**
   * ✅ Get schedules by date range
   */
 getSchedulesByDateRange(startDate: string, endDate: string): Observable<ScheduleResponse> {
    // ✅ FIXED: Gunakan HttpParams untuk query parameters
    let params = new HttpParams()
      .set('startDate', startDate)  // ✅ Sesuai dengan backend
      .set('endDate', endDate);      // ✅ Sesuai dengan backend

    console.log('📤 Request:', `${this.apiUrl}/range?startDate=${startDate}&endDate=${endDate}`);

    return this.http.get<ScheduleResponse>(`${this.apiUrl}/range`, { params });
  }

  /**
   * ✅ Get single schedule
   */
  getSchedule(id: string): Observable<Schedule> {
    return this.http.get<Schedule>(`${this.apiUrl}/${id}`);
  }

  /**
   * ✅ Update schedule - accept partial update
   */
  updateSchedule(id: string, updateData: Partial<SchedulePayload>): Observable<ScheduleResponse> {
    console.log('📤 Updating schedule:', updateData);
    
    return this.http.put<ScheduleResponse>(`${this.apiUrl}/${id}`, updateData);
  }

  /**
   * ✅ Delete schedule
   */
  deleteSchedule(id: string): Observable<ScheduleResponse> {
    return this.http.delete<ScheduleResponse>(`${this.apiUrl}/${id}`);
  }

  /**
   * ✅ Update schedule status
   */
  updateScheduleStatus(id: string, status: string): Observable<ScheduleResponse> {
    return this.http.patch<ScheduleResponse>(`${this.apiUrl}/${id}/status`, { status });
  }

  /**
   * ✅ Toggle reminder
   */
  toggleReminder(id: string, enabled: boolean): Observable<ScheduleResponse> {
    return this.http.patch<ScheduleResponse>(`${this.apiUrl}/${id}/reminder`, { 
      reminderEnabled: enabled 
    });
  }

  /**
   * ✅ Send WhatsApp reminder
   */


  /**
   * ✅ Helper: Format date to YYYY-MM-DD
   */
  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }



  // Update reminder settings
  updateReminderSettings(id: string, settings: ReminderSettings): Observable<Schedule> {
    return this.http.patch<ApiResponse<Schedule>>(`${this.apiUrl}/${id}/reminder-settings`, settings)
      .pipe(
        map(response => {
          if (!response.data) {
            throw new Error('Failed to update reminder settings');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  // Send WhatsApp reminder manually
  sendWhatsAppReminder(id: string): Observable<ReminderResponse> {
    return this.http.post<ReminderResponse>(`${this.apiUrl}/${id}/send-whatsapp-reminder`, {})
      .pipe(
        catchError(this.handleError)
      );
  }

  // Check schedule conflicts
  checkConflicts(schedule: Partial<Schedule>): Observable<ConflictResponse> {
    return this.http.post<ConflictResponse>(`${this.apiUrl}/check-conflicts`, schedule)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Helper method for error handling
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      if (error.error?.message) {
        errorMessage = error.error.message;
      } else if (error.message) {
        errorMessage = error.message;
      } else {
        errorMessage = `Server returned code ${error.status}: ${error.statusText}`;
      }
    }
    
    console.error('Schedule Service Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
