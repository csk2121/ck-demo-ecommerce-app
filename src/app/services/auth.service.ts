import { Injectable, signal } from '@angular/core';

export interface User {
  username: string;
  displayName: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Hardcoded credentials for automation testing
  private readonly VALID_USERNAME = 'testUser';
  private readonly VALID_PASSWORD = 'testPwd';

  // Reactive auth state using Angular signals
  private _isLoggedIn = signal(false);
  private _currentUser = signal<User | null>(null);

  readonly isLoggedIn = this._isLoggedIn.asReadonly();
  readonly currentUser = this._currentUser.asReadonly();

  constructor() {
    // Restore session from sessionStorage
    const stored = sessionStorage.getItem('ck_session');
    if (stored) {
      try {
        const user = JSON.parse(stored) as User;
        this._currentUser.set(user);
        this._isLoggedIn.set(true);
      } catch {
        sessionStorage.removeItem('ck_session');
      }
    }
  }

  login(username: string, password: string): { success: boolean; error?: string } {
    if (username === this.VALID_USERNAME && password === this.VALID_PASSWORD) {
      const user: User = {
        username,
        displayName: 'Test User'
      };
      this._currentUser.set(user);
      this._isLoggedIn.set(true);
      sessionStorage.setItem('ck_session', JSON.stringify(user));
      return { success: true };
    }
    return { success: false, error: 'Invalid username or password.' };
  }

  logout(): void {
    this._currentUser.set(null);
    this._isLoggedIn.set(false);
    sessionStorage.removeItem('ck_session');
  }
}
