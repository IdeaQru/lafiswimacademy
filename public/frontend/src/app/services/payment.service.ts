// frontend/src/app/services/payment.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { PaymentRecord } from '../models/payment.model';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  count?: number;
  error?: string;
}



interface PaymentStats {
  totalPayments: number;
  totalAmount: number;
  byMethod: any[];
  byMonth: any[];
}

interface MonthlyRevenue {
  year: number;
  month: number;
  totalRevenue: number;
  paymentCount: number;
  byMethod: any[];
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = `${environment.apiUrl}/payments`;

  constructor(private http: HttpClient) {}

  // ==================== GET PAYMENTS ====================

  /**
   * ✅ Get all payments
   */
  getAllPayments(query?: any): Observable<PaymentRecord[]> {
    console.log('📥 Getting all payments with query:', query);

    return this.http.get<ApiResponse<PaymentRecord[]>>(`${this.apiUrl}`, { params: query })
      .pipe(
        tap(response => console.log('✅ Payments loaded:', response.data?.length)),
        map(response => response.success && response.data ? response.data : []),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Get payments by student ID
   */
  getPaymentsByStudentId(studentId: string): Observable<PaymentRecord[]> {
    console.log('💳 Getting payments for student:', studentId);

    return this.http.get<ApiResponse<PaymentRecord[]>>(`${this.apiUrl}?studentId=${studentId}`)
      .pipe(
        tap(response => {
          console.log('✅ Student payments loaded:', response.data?.length);
        }),
        map(response => {
          if (!response.success || !response.data) {
            return [];
          }
          // Sort by paymentDate descending (newest first)
          return response.data.sort((a, b) => 
            new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime()
          );
        }),
        catchError(error => {
          console.error('❌ Error getting student payments:', error);
          return throwError(() => new Error('Failed to get student payments'));
        })
      );
  }

  /**
   * ✅ Get payments for month
   */
  getPaymentsByMonth(year: number, month: number): Observable<PaymentRecord[]> {
    console.log(`📅 Getting payments for ${year}-${month}`);

    return this.http.get<ApiResponse<PaymentRecord[]>>(`${this.apiUrl}`, {
      params: {
        year: year.toString(),
        month: month.toString()
      }
    })
      .pipe(
        map(response => response.success && response.data ? response.data : []),
        catchError(this.handleError)
      );
  }

  // ==================== GET STATISTICS ====================

  /**
   * ✅ Get payment statistics
   */
  getPaymentStats(): Observable<PaymentStats> {
    console.log('📊 Getting payment statistics');

    return this.http.get<ApiResponse<PaymentStats>>(`${this.apiUrl}/stats`)
      .pipe(
        tap(response => console.log('✅ Stats loaded:', response.data)),
        map(response => {
          if (!response.success || !response.data) {
            throw new Error('Failed to get payment stats');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  /**
   * ✅ Get monthly revenue
   */
  getMonthlyRevenue(year: number, month: number): Observable<MonthlyRevenue> {
    console.log(`💰 Getting revenue for ${year}-${month}`);

    return this.http.get<ApiResponse<MonthlyRevenue>>(`${this.apiUrl}/revenue/${year}/${month}`)
      .pipe(
        tap(response => console.log('✅ Revenue loaded:', response.data)),
        map(response => {
          if (!response.success || !response.data) {
            throw new Error('Failed to get monthly revenue');
          }
          return response.data;
        }),
        catchError(this.handleError)
      );
  }

  // ==================== CREATE PAYMENT ====================

  /**
   * ✅ Add new payment
   */
  addPayment(paymentData: any): Observable<PaymentRecord> {
    console.log('💳 Adding new payment:', paymentData);

    return this.http.post<ApiResponse<PaymentRecord>>(`${this.apiUrl}`, paymentData)
      .pipe(
        tap(response => console.log('✅ PaymentRecord added:', response.data)),
        map(response => {
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Failed to add payment');
          }
          return response.data;
        }),
        catchError(error => {
          console.error('❌ Error adding payment:', error);
          return this.handleError(error);
        })
      );
  }

  /**
   * ✅ Create payment (alias untuk addPayment)
   */
  createPayment(paymentData: any): Observable<PaymentRecord> {
    return this.addPayment(paymentData);
  }

  // ==================== UPDATE PAYMENT ====================

  /**
   * ✅ Update payment
   */
  updatePayment(paymentId: string, paymentData: any): Observable<PaymentRecord> {
    console.log('✏️ Updating payment:', paymentId);

    return this.http.put<ApiResponse<PaymentRecord>>(`${this.apiUrl}/${paymentId}`, paymentData)
      .pipe(
        tap(response => console.log('✅ PaymentRecord updated:', response.data)),
        map(response => {
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Failed to update payment');
          }
          return response.data;
        }),
        catchError(error => {
          console.error('❌ Error updating payment:', error);
          return this.handleError(error);
        })
      );
  }

  // ==================== DELETE PAYMENT ====================

  /**
   * ✅ Delete payment
   */
  deletePayment(paymentId: string): Observable<void> {
    console.log('🗑️ Deleting payment:', paymentId);

    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${paymentId}`)
      .pipe(
        tap(() => console.log('✅ PaymentRecord deleted')),
        map(() => undefined),
        catchError(error => {
          console.error('❌ Error deleting payment:', error);
          return this.handleError(error);
        })
      );
  }

  // ==================== ERROR HANDLING ====================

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
      console.error(`Backend returned code ${error.status}`);
      console.error(`Body:`, error.error);

      if (error.status === 0) {
        errorMessage = 'Unable to connect to server. Please check if the backend is running.';
      } else if (error.error && error.error.message) {
        errorMessage = error.error.message;
      } else if (error.error && error.error.error) {
        errorMessage = error.error.error;
      } else {
        errorMessage = `Server Error: ${error.status} - ${error.statusText}`;
      }
    }

    console.error('❌ HTTP Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
