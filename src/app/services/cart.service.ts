import { Injectable, computed, signal } from '@angular/core';
import { CartItem, Pizza } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storageKey = 'pizzeria-cart';
  readonly items = signal<CartItem[]>(this.load());
  readonly count = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  readonly total = computed(() => this.items().reduce((sum, item) => sum + item.unitPrice * item.quantity, 0));

  addPizza(pizza: Pizza): void {
    this.add({
      key: `pizza-${pizza.id}`,
      id: pizza.id,
      name: pizza.name,
      image: pizza.image,
      unitPrice: Number(pizza.price),
      quantity: 1,
      customizations: []
    });
  }

  addCustomPizza(name: string, price: number, selected: string[]): void {
    const key = `custom-${selected.slice().sort().join('-') || 'plain'}`;
    this.add({
      key,
      id: key,
      name,
      image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=300&h=220&fit=crop',
      unitPrice: price,
      quantity: 1,
      customizations: selected
    });
  }

  updateQuantity(key: string, quantity: number): void {
    if (quantity < 1) {
      this.remove(key);
      return;
    }
    this.save(this.items().map((item) => item.key === key ? { ...item, quantity } : item));
  }

  remove(key: string): void {
    this.save(this.items().filter((item) => item.key !== key));
  }

  clear(): void { this.save([]); }

  private add(newItem: CartItem): void {
    const existing = this.items().find((item) => item.key === newItem.key);
    const updated = existing
      ? this.items().map((item) => item.key === newItem.key ? { ...item, quantity: item.quantity + 1 } : item)
      : [...this.items(), newItem];
    this.save(updated);
  }

  private save(items: CartItem[]): void {
    this.items.set(items);
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  private load(): CartItem[] {
    try { return JSON.parse(localStorage.getItem(this.storageKey) ?? '[]') as CartItem[]; }
    catch { return []; }
  }
}
