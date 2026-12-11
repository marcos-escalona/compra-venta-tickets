import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API = 'http://localhost:8082';
  private platformId = inject(PLATFORM_ID);

  constructor(private http: HttpClient) {}

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  login(email: string, pwd: string): Observable<string> {
    return this.http.post(`${this.API}/users/login`, { email, pwd }, { responseType: 'text' }).pipe(
      tap(token => {
        if (token && this.isBrowser) {
          localStorage.setItem('auth_token', token);
        }
      })
    );
  }

  register(email: string, pwd1: string, pwd2: string): Observable<string> {
    return this.http.post(`${this.API}/users/register`, { email, pwd1, pwd2 }, { responseType: 'text' });
  }

  forgotPassword(email: string): Observable<string> {
    return this.http.post(`${this.API}/users/forgot-password`, { email }, { responseType: 'text' });
  }

  resetPassword(token: string, newPassword: string): Observable<string> {
    return this.http.post(`${this.API}/users/reset-password`, { token, newPassword }, { responseType: 'text' });
  }

  confirmAccount(token: string): Observable<string> {
    return this.http.get(`${this.API}/users/confirm`, {
      params: { token },
      responseType: 'text'
    });
  }

  cancelAccount(): Observable<string> {
    const token = this.getToken();
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    
    return this.http.delete(`${this.API}/users/cancel`, { 
      headers, 
      responseType: 'text' 
    }).pipe(
      tap(() => this.logout())
    );
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem('auth_token');
    }
  }

  getToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem('auth_token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}