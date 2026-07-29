import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly key = 'pizzeria-user';
  readonly user = signal<string | null>(localStorage.getItem(this.key));

  login(email: string): void {
    this.user.set(email);
    localStorage.setItem(this.key, email);
  }

  logout(): void {
    this.user.set(null);
    localStorage.removeItem(this.key);
  }
}
