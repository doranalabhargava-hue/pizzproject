import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <main class="page container">
      <h1>Shopping Cart & Checkout</h1>
      @if (!cart.items().length && !success()) {
        <div class="empty card"><h2>Your cart is empty</h2><a routerLink="/order" class="btn btn-primary">Browse Pizzas</a></div>
      } @else if (success()) {
        <div class="success card"><div>✓</div><h2>Order placed successfully!</h2><p>Your final bill is ₹{{ paidTotal() }}.</p><a routerLink="/" class="btn btn-primary">Back to Home</a></div>
      } @else {
        <div class="checkout-grid">
          <section class="card items">
            @for (item of cart.items(); track item.key) {
              <article class="item">
                <img [src]="item.image" [alt]="item.name">
                <div><h3>{{ item.name }}</h3><p>{{ item.customizations.join(', ') || 'Standard pizza' }}</p><strong>₹{{ item.unitPrice }} each</strong></div>
                <div class="qty"><button (click)="cart.updateQuantity(item.key, item.quantity - 1)">−</button><span>{{ item.quantity }}</span><button (click)="cart.updateQuantity(item.key, item.quantity + 1)">+</button></div>
                <strong>₹{{ item.unitPrice * item.quantity }}</strong>
                <button class="remove" (click)="cart.remove(item.key)">Remove</button>
              </article>
            }
          </section>
          <aside class="card bill">
            <h2>Billing Details</h2>
            <label>Full Name<input class="form-control" [(ngModel)]="name" #nameField="ngModel" required minlength="3"></label>
            @if (nameField.invalid && submitted()) { <div class="error">Enter at least 3 characters.</div> }
            <label>Phone Number<input class="form-control" [(ngModel)]="phone" #phoneField="ngModel" required pattern="[0-9]{10}" maxlength="10"></label>
            @if (phoneField.invalid && submitted()) { <div class="error">Enter a valid 10-digit number.</div> }
            <label>Delivery Address<textarea class="form-control" [(ngModel)]="address" #addressField="ngModel" required minlength="10"></textarea></label>
            @if (addressField.invalid && submitted()) { <div class="error">Enter a complete delivery address.</div> }
            <hr><div class="line"><span>Subtotal</span><span>₹{{ cart.total() }}</span></div><div class="line"><span>Delivery</span><span>₹{{ delivery }}</span></div><div class="line grand"><span>Grand Total</span><strong>₹{{ cart.total() + delivery }}</strong></div>
            <button class="btn btn-primary place" (click)="placeOrder(nameField.valid && phoneField.valid && addressField.valid)">Place Order</button>
          </aside>
        </div>
      }
    </main>
  `,
  styles: [`
    h1{font-size:38px}.checkout-grid{display:grid;grid-template-columns:1fr 370px;gap:24px;align-items:start}.items{padding:8px 22px}.item{display:grid;grid-template-columns:110px 1fr 110px 90px 65px;gap:16px;align-items:center;padding:18px 0;border-bottom:1px solid #eee}.item:last-child{border:0}.item img{width:105px;height:85px;object-fit:cover;border-radius:8px}.item h3{margin:0 0 6px}.item p{color:#666;font-size:13px}.qty{display:flex;align-items:center;justify-content:center;gap:10px}.qty button{border:0;background:#eee;border-radius:5px;width:30px;height:30px}.remove{border:0;background:none;color:#c62828}.bill{padding:25px;position:sticky;top:98px}.bill label{display:block;margin:15px 0 7px;font-weight:700}.bill textarea{min-height:85px;resize:vertical}.line{display:flex;justify-content:space-between;margin:12px 0}.grand{font-size:21px}.place{width:100%;margin-top:14px}.success{text-align:center;padding:55px}.success div{font-size:60px;color:#15803d}.success h2{font-size:32px}@media(max-width:950px){.checkout-grid{grid-template-columns:1fr}.bill{position:static}}@media(max-width:700px){.item{grid-template-columns:80px 1fr 90px}.item img{width:75px;height:65px}.item>strong{grid-column:2}.remove{grid-column:3;grid-row:2}}
  `]
})
export class CartComponent {
  readonly delivery = 40;
  readonly submitted = signal(false);
  readonly success = signal(false);
  readonly paidTotal = signal(0);
  name = '';
  phone = '';
  address = '';

  constructor(public readonly cart: CartService) {}

  placeOrder(valid: boolean | null): void {
    this.submitted.set(true);
    if (!valid) return;
    this.paidTotal.set(this.cart.total() + this.delivery);
    this.cart.clear();
    this.success.set(true);
  }
}
