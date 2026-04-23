import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppStateService } from '../../../core/services/app-state.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="bg-burgundy-900 text-white sticky top-0 z-50 shadow-lg">
      <nav class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <a routerLink="/" class="flex items-center">
            <img [src]="logoUrl" alt="Logo Vinifera Imports" class="h-11 w-auto object-contain">
          </a>

          <div class="hidden md:flex items-center gap-8">
            <a routerLink="/" routerLinkActive="text-gold-400" [routerLinkActiveOptions]="{exact: true}"
               class="hover:text-gold-300 transition-colors font-medium">Home</a>
            <a routerLink="/catalogo" routerLinkActive="text-gold-400"
               class="hover:text-gold-300 transition-colors font-medium">Catálogo</a>
            <a routerLink="/clube" routerLinkActive="text-gold-400"
               class="hover:text-gold-300 transition-colors font-medium">Clube do Vinho</a>
            <a routerLink="/quem-somos" routerLinkActive="text-gold-400"
               class="hover:text-gold-300 transition-colors font-medium">Quem Somos</a>
          </div>

          <div class="flex items-center gap-4">
            <div class="flex items-center bg-burgundy-800 rounded-full p-1">
              <button 
                (click)="setClientType('PF')"
                [class]="clientType === 'PF' ? 'bg-gold-500 text-burgundy-900' : 'text-white hover:text-gold-300'"
                class="px-3 py-1 rounded-full text-sm font-medium transition-all">
                PF
              </button>
              <button 
                (click)="setClientType('PJ')"
                [class]="clientType === 'PJ' ? 'bg-gold-500 text-burgundy-900' : 'text-white hover:text-gold-300'"
                class="px-3 py-1 rounded-full text-sm font-medium transition-all">
                PJ
              </button>
            </div>

            <button
              routerLink="/checkout"
              class="relative p-2 hover:text-gold-300 transition-colors"
              aria-label="Ir para checkout">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <span *ngIf="cartCount > 0" 
                    class="absolute -top-1 -right-1 bg-gold-500 text-burgundy-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {{cartCount}}
              </span>
            </button>

            <button class="md:hidden p-2" (click)="toggleMobileMenu()">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>

        <div *ngIf="mobileMenuOpen" class="md:hidden mt-4 pb-4 border-t border-burgundy-700">
          <div class="flex flex-col gap-4 pt-4">
            <a routerLink="/" (click)="toggleMobileMenu()" class="hover:text-gold-300 transition-colors font-medium">Home</a>
            <a routerLink="/catalogo" (click)="toggleMobileMenu()" class="hover:text-gold-300 transition-colors font-medium">Catálogo</a>
            <a routerLink="/clube" (click)="toggleMobileMenu()" class="hover:text-gold-300 transition-colors font-medium">Clube do Vinho</a>
            <a routerLink="/quem-somos" (click)="toggleMobileMenu()" class="hover:text-gold-300 transition-colors font-medium">Quem Somos</a>
          </div>
        </div>
      </nav>
    </header>
  `
})
export class HeaderComponent {
  private appState = inject(AppStateService);
  logoUrl = '/logomarca.png';
  
  clientType = 'PF';
  mobileMenuOpen = false;
  cartCount = 0;

  ngOnInit() {
    this.appState.clientType$.subscribe(type => this.clientType = type);
    this.appState.cart$.subscribe(cart => {
      this.cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    });
  }

  setClientType(type: 'PF' | 'PJ') {
    this.appState.setClientType(type);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
}