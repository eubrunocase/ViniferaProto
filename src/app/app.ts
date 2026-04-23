import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <app-header></app-header>
    <main>
      <router-outlet></router-outlet>
    </main>
    <footer class="bg-burgundy-900 text-white py-8 mt-12">
      <div class="container mx-auto px-4 text-center">
        <p class="font-serif text-xl text-gold-400 mb-2">Vinifera Imports</p>
        <p class="text-burgundy-200 text-sm">© 2024 Vinifera Imports. Todos os direitos reservados.</p>
      </div>
    </footer>
  `
})
export class App {}