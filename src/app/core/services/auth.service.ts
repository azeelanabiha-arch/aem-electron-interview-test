import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface LoginRequest {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly loginUrl =
    'http://test-demo.aemenersol.com/api/account/login';

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<string> {
    return this.http.post(this.loginUrl, credentials, {
      responseType: 'text'
    });
  }

  saveToken(token: string): void {
    const cleanToken = token.replace(/^"|"$/g, '');
    sessionStorage.setItem('token', cleanToken);
  }

  getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    sessionStorage.removeItem('token');
  }
}