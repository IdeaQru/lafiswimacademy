// src/app/services/user.service.ts

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

// ← ADD: Interface for populated coach
export interface CoachPopulated {
  _id: string;
  fullName: string;
  email?: string;
  phone?: string;
}

export interface User {
  _id?: string;
  username: string;
  email?: string;
  phone?: string;
  fullName?: string;
  role: string;
  coachId?: string | CoachPopulated; // ← Can be string ID or populated object
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/users`;

  /**
   * Get all users
   */
  getUsers(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  /**
   * Get user by ID
   */
  getUserById(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${userId}`);
  }

  /**
   * Create new user
   */
  createUser(user: any): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }

  /**
   * Update user
   */
  updateUser(userId: string, userData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${userId}`, userData);
  }

  /**
   * Delete user
   */
  deleteUser(userId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${userId}`);
  }

  /**
   * Reset user password
   */
  resetPassword(userId: string, newPassword: string): Observable<any> {
    // ← FIX: Use PUT method to match backend route
    return this.http.put(`${this.apiUrl}/${userId}/reset-password`, { 
      password: newPassword,
      newPassword: newPassword // Send both for compatibility
    });
  }

  /**
   * Link coach to user
   */
  linkCoachToUser(userId: string, coachId: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${userId}/link-coach`, { coachId });
  }
}
