import { Component, OnInit, computed, signal } from '@angular/core';
import { Ingredient } from '../models/models';
import { DataService } from '../services/data.service';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  template: `
    <main class="page container">
      <div class="intro"><h1>Build Your Pizza</h1><p>Choose ingredients. Price updates in real time.</p></div>
      <div class="builder">
        <section class="ingredients card">
          @if (loading()) { <div class="empty">Loading ingredients...</div> }
          @for (item of ingredients(); track item.id) {
            <label class="row">
              <img [src]="item.image" [alt]="item.tname" (error)="fallback($event)">
              <span class="name">{{ item.tname }}</span>
              <strong>₹{{ item.price }}</strong>
              <input type="checkbox" [checked]="isSelected(item)" (change)="toggle(item)">
              <span class="add">Add</span>
            </label>
          }
        </section>
        <aside class="summary card">
          <h2>Your Custom Pizza</h2>
          <p>Base pizza</p><strong>₹{{ basePrice }}</strong>
          <hr>
          @for (item of selected(); track item.id) { <div class="selected"><span>{{ item.tname }}</span><span>₹{{ item.price }}</span></div> }
          @if (!selected().length) { <p class="muted">No extra toppings selected.</p> }
          <hr>
          <div class="total"><span>Total Cost</span><strong>₹{{ total() }}</strong></div>
          <button class="btn btn-primary full" (click)="build()">{{ added() ? 'Added to Cart ✓' : 'Build Ur Pizza' }}</button>
        </aside>
      </div>
    </main>
  `,
  styles: [`
    .intro{text-align:center;margin-bottom:24px}.intro h1{font-size:38px;margin-bottom:8px}.intro p{color:#666}.builder{display:grid;grid-template-columns:1fr 340px;gap:24px;align-items:start}.ingredients{overflow:hidden}.row{display:grid;grid-template-columns:100px 1fr 80px 25px 45px;align-items:center;gap:10px;padding:10px 18px;border-bottom:1px solid #eee}.row:last-child{border:0}.row img{width:90px;height:65px;object-fit:cover;border-radius:7px}.name{font-weight:700}.add{color:#d88900;font-weight:700}.summary{padding:25px;position:sticky;top:98px}.summary h2{margin-top:0}.summary>strong{display:block;margin-top:-34px;text-align:right}.selected,.total{display:flex;justify-content:space-between;margin:12px 0}.total{font-size:22px}.muted{color:#777}.full{width:100%;margin-top:15px}@media(max-width:820px){.builder{grid-template-columns:1fr}.summary{position:static}}@media(max-width:560px){.row{grid-template-columns:70px 1fr 55px 22px}.row img{width:60px;height:50px}.add{display:none}}
  `]
})
export class BuildComponent implements OnInit {
  readonly basePrice = 200;
  readonly ingredients = signal<Ingredient[]>([]);
  readonly selected = signal<Ingredient[]>([]);
  readonly loading = signal(true);
  readonly added = signal(false);
  readonly total = computed(() => this.basePrice + this.selected().reduce((sum, item) => sum + item.price, 0));

  constructor(private readonly data: DataService, private readonly cart: CartService) {}

  ngOnInit(): void {
    this.data.getIngredients().subscribe({ next: (items) => { this.ingredients.set(items); this.loading.set(false); }, error: () => this.loading.set(false) });
  }
  isSelected(item: Ingredient): boolean { return this.selected().some((x) => x.id === item.id); }
  toggle(item: Ingredient): void { this.selected.update((items) => this.isSelected(item) ? items.filter((x) => x.id !== item.id) : [...items, item]); }
  build(): void {
    this.cart.addCustomPizza('Custom Pizza', this.total(), this.selected().map((item) => item.tname));
    this.added.set(true); setTimeout(() => this.added.set(false), 1000);
  }
  fallback(event: Event): void { (event.target as HTMLImageElement).src = 'https://placehold.co/120x90?text=Topping'; }
}
