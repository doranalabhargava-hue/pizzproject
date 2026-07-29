import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <main class="page container auth-page">
      <form class="card form" #loginForm="ngForm" (ngSubmit)="submit(loginForm.valid)">
        <div class="logo">🍕</div><h1>Sign In</h1><p>Use any valid email and a password with at least 6 characters.</p>
        <label>Email<input class="form-control" type="email" name="email" [(ngModel)]="email" required email></label>
        <label>Password<input class="form-control" type="password" name="password" [(ngModel)]="password" required minlength="6"></label>
        @if (attempted() && !loginForm.valid) { <div class="error">Please enter valid login details.</div> }
        <button class="btn btn-primary" type="submit">Login</button>
      </form>
    </main>
  `,
  styles: [`.auth-page{display:grid;place-items:center}.form{width:min(420px,100%);padding:35px}.logo{text-align:center;font-size:60px}.form h1{text-align:center;margin:5px}.form p{text-align:center;color:#666}.form label{display:block;margin:16px 0 7px;font-weight:700}.form button{width:100%;margin-top:20px}`]
})
export class LoginComponent {
  email = '';
  password = '';
  readonly attempted = signal(false);
  constructor(private readonly auth: AuthService, private readonly router: Router) {}
  submit(valid: boolean | null): void {
    this.attempted.set(true);
    if (!valid) return;
    this.auth.login(this.email);
    void this.router.navigateByUrl('/');
  }
}
