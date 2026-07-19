import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, from, of, throwError } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

import { LocalAuthService } from './local-auth.service';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResult {
  token: string;
  source: 'api' | 'pouchdb';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly loginUrl =
    'http://test-demo.aemenersol.com/api/account/login';

  constructor(
    private http: HttpClient,
    private localAuthService: LocalAuthService
  ) {}

  login(credentials: LoginRequest): Observable<LoginResult> {
    return this.http
      .post(this.loginUrl, credentials, { responseType: 'text' })
      .pipe(
        switchMap(token =>
          from(this.localAuthService.saveCredentials(credentials)).pipe(
            map(() => ({ token, source: 'api' as const }))
          )
        ),
        catchError(apiError =>
          from(this.localAuthService.validateCredentials(credentials)).pipe(
            switchMap(isValid =>
              isValid
                ? of({ token: 'pouchdb-local-session', source: 'pouchdb' as const })
                : throwError(() => apiError)
            )
          )
        )
      );
  }

  saveSession(result: LoginResult): void {
    const token = result.token;
    const cleanToken = token.replace(/^"|"$/g, '');
    sessionStorage.setItem('token', cleanToken);
    sessionStorage.setItem('loginSource', result.source);
  }

  getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isOfflineSession(): boolean {
    return sessionStorage.getItem('loginSource') === 'pouchdb';
  }

  logout(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('loginSource');
  }
}
