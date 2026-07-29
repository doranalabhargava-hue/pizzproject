import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Ingredient, Pizza } from '../models/models';

@Injectable({ providedIn: 'root' })
export class DataService {
  constructor(private readonly http: HttpClient) {}

  getPizzas(): Observable<Pizza[]> {
    return this.http.get<Pizza[]>('assets/data/pizzas.json').pipe(
      map((items) => items.map((item) => ({ ...item, price: Number(item.price) })))
    );
  }

  getIngredients(): Observable<Ingredient[]> {
    return this.http.get<Ingredient[]>('assets/data/ingredients.json').pipe(
      map((items) => items.map((item) => ({ ...item, price: Number(item.price) })))
    );
  }
}
