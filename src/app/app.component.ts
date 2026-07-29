import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './services/cart.service';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <nav class="container nav">
        <a routerLink="/" class="brand" aria-label="Pizzeria home">
          <span class="pizza-mark">🍕</span><span>Pizzeria</span>
        </a>
        <div class="links">
          <a routerLink="/order" routerLinkActive="active">Order Pizza</a>
          <a routerLink="/build" routerLinkActive="active">Build Ur Pizza</a>
        </div>
        <div class="actions">
          @if (auth.user()) {
            <span class="user">{{ auth.user() }}</span>
            <button class="auth-btn" (click)="auth.logout()">Logout</button>
          } @else {
            <a routerLink="/login" class="auth-btn">Sign In / Login</a>
          }
          <a routerLink="/cart" class="cart">🛒 Shopping cart <b>{{ cart.count() }}</b></a>
        </div>
      </nav>
    </header>
    <router-outlet />
    <footer>Copyright © 2026 Pizzeria. All rights reserved.</footer>
  `,
  styles: [`
    .header{background:#050505;color:white;position:sticky;top:0;z-index:20;box-shadow:0 3px 15px #0003}.nav{min-height:74px;display:flex;align-items:center;gap:28px}.brand{display:flex;align-items:center;gap:9px;font-size:28px}.pizza-mark{font-size:34px}.links{display:flex;gap:24px;flex:1}.links a{padding:26px 0;color:#ddd}.links a.active,.links a:hover{color:#f6a800}.actions{display:flex;align-items:center;gap:10px}.cart,.auth-btn{background:#f6a800;color:#111;border:0;padding:11px 14px;border-radius:6px;font-weight:700}.auth-btn{background:#292929;color:white}.user{max-width:150px;overflow:hidden;text-overflow:ellipsis}.cart b{background:#111;color:white;border-radius:50%;padding:2px 7px;margin-left:4px}footer{text-align:center;color:#9a6b00;padding:15px;background:white;border-top:1px solid #eee}@media(max-width:820px){.nav{flex-wrap:wrap;padding:10px 0}.links{order:3;width:100%;justify-content:center}.actions{margin-left:auto}.user{display:none}}@media(max-width:540px){.brand span:last-child{display:none}.actions{gap:5px}.cart,.auth-btn{padding:9px;font-size:12px}}
  `]
})
export class AppComponent {
  constructor(public readonly cart: CartService, public readonly auth: AuthService) {}
}
