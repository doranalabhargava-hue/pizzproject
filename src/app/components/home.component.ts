import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="page">
      <section class="container hero card">
        <div>
          <p class="eyebrow">FRESH • HOT • DELICIOUS</p>
          <h1>Our story</h1>
          <p>At Pizzeria, every pizza begins with fresh dough, rich tomato sauce and quality toppings. Browse our menu or create your own pizza and see the price update instantly.</p>
          <div class="hero-buttons"><a routerLink="/order" class="btn btn-primary">Order Pizza</a><a routerLink="/build" class="btn btn-dark">Build Your Pizza</a></div>
        </div>
        <img src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&h=650&fit=crop" alt="Fresh pizza">
      </section>
      <section class="container features">
        <article class="card"><span>🥬</span><h2>Fresh Ingredients</h2><p>Carefully selected vegetables, cheese and toppings.</p></article>
        <article class="card"><span>👨‍🍳</span><h2>Our Chefs</h2><p>Prepared with skill, hygiene and consistent quality.</p></article>
        <article class="card"><span>⏱️</span><h2>45 min delivery</h2><p>Fast checkout and a clear order summary.</p></article>
      </section>
    </main>
  `,
  styles: [`
    .hero{display:grid;grid-template-columns:1.05fr .95fr;overflow:hidden;min-height:430px}.hero>div{padding:58px}.hero img{width:100%;height:100%;object-fit:cover}.eyebrow{color:#d88900;font-weight:800;letter-spacing:2px}.hero h1{font-size:52px;margin:10px 0 18px}.hero p{line-height:1.7;color:#555}.hero-buttons{display:flex;gap:12px;margin-top:26px}.features{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:24px}.features article{padding:28px;text-align:center}.features span{font-size:45px}.features h2{margin-bottom:8px}.features p{color:#666}@media(max-width:760px){.hero{grid-template-columns:1fr}.hero>div{padding:35px}.hero h1{font-size:40px}.hero img{max-height:280px}.features{grid-template-columns:1fr}}
  `]
})
export class HomeComponent {}
