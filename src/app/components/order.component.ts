import { Component, OnInit, signal } from '@angular/core';
import { DataService } from '../services/data.service';
import { CartService } from '../services/cart.service';
import { Pizza } from '../models/models';

@Component({
  standalone: true,
  template: `
    <main class="page container">
      <div class="title"><div><h1>Order Pizza</h1><p>Choose your favourite pizza and add it to the cart.</p></div><input class="form-control" placeholder="Search pizza..." (input)="search.set($any($event.target).value)"></div>
      @if (loading()) { <div class="empty">Loading pizzas...</div> }
      @if (error()) { <div class="empty error">{{ error() }}</div> }
      <section class="grid">
        @for (pizza of filteredPizzas(); track pizza.id) {
          <article class="pizza-card card">
            <div class="type" [class.nonveg]="pizza.type === 'nonveg'">●</div>
            <img [src]="pizza.image" [alt]="pizza.name" (error)="fallback($event)">
            <div class="content">
              <div class="top"><h2>{{ pizza.name }}</h2><strong>₹{{ pizza.price }}</strong></div>
              <p>{{ pizza.description }}</p>
              <p><b>Ingredients:</b> {{ pizza.ingredients.join(', ') }}</p>
              <p><b>Toppings:</b> {{ pizza.topping.join(', ') }}</p>
              <button class="btn btn-primary" (click)="add(pizza)">{{ addedId() === pizza.id ? 'Added ✓' : 'Add to Cart' }}</button>
            </div>
          </article>
        } @empty { <div class="empty card">No pizzas found.</div> }
      </section>
    </main>
  `,
  styles: [`
    .title{display:flex;justify-content:space-between;align-items:end;margin-bottom:24px}.title h1{font-size:38px;margin:0}.title p{color:#666}.title input{max-width:280px}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:22px}.pizza-card{position:relative;display:grid;grid-template-columns:190px 1fr;overflow:hidden}.pizza-card img{width:100%;height:100%;min-height:285px;object-fit:cover}.content{padding:22px}.top{display:flex;justify-content:space-between;gap:10px}.top h2{margin:0}.top strong{font-size:20px}.content p{color:#555;line-height:1.45;font-size:14px}.type{position:absolute;top:12px;left:12px;background:white;color:green;border:2px solid green;padding:1px 5px;z-index:1}.type.nonveg{color:red;border-color:red}@media(max-width:900px){.grid{grid-template-columns:1fr}}@media(max-width:560px){.title{display:block}.title input{max-width:none}.pizza-card{grid-template-columns:1fr}.pizza-card img{height:220px;min-height:0}}
  `]
})
export class OrderComponent implements OnInit {
  readonly pizzas = signal<Pizza[]>([]);
  readonly search = signal('');
  readonly loading = signal(true);
  readonly error = signal('');
  readonly addedId = signal('');

  constructor(private readonly data: DataService, private readonly cart: CartService) {}

  ngOnInit(): void {
    this.data.getPizzas().subscribe({
      next: (items) => { this.pizzas.set(items); this.loading.set(false); },
      error: () => { this.error.set('Pizza data could not be loaded.'); this.loading.set(false); }
    });
  }

  filteredPizzas(): Pizza[] {
    const value = this.search().trim().toLowerCase();
    return this.pizzas().filter((pizza) => !value || pizza.name.toLowerCase().includes(value));
  }

  add(pizza: Pizza): void {
    this.cart.addPizza(pizza); this.addedId.set(pizza.id); setTimeout(() => this.addedId.set(''), 900);
  }

  fallback(event: Event): void { (event.target as HTMLImageElement).src = 'https://placehold.co/400x300?text=Pizza'; }
}
