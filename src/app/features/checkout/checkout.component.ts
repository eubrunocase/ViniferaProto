import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { CartItem } from '../../core/models/wine.model';
import { AppStateService } from '../../core/services/app-state.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="font-serif text-3xl font-bold text-burgundy-900 mb-8">Carrinho de Compras</h1>

      <div *ngIf="cart.length === 0" class="text-center py-12 bg-burgundy-50 rounded-lg">
        <p class="text-gray-600 text-lg mb-4">Seu carrinho está vazio</p>
        <a routerLink="/catalogo" class="text-burgundy-700 hover:text-burgundy-900 font-medium underline">
          Ver Catálogo
        </a>
      </div>

      <div *ngIf="cart.length > 0" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2">
          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <div *ngFor="let item of cart" class="flex items-center p-4 border-b border-gray-100">
              <img [src]="item.wine.image" [alt]="item.wine.name" class="w-20 h-20 object-cover rounded">
              <div class="flex-grow ml-4">
                <h3 class="font-semibold text-burgundy-900">{{item.wine.name}}</h3>
                <p class="text-sm text-gray-500">{{item.wine.region}} • {{item.wine.year}}</p>
                <p class="text-sm text-burgundy-700 font-medium">
                  {{clientType === 'PF' ? 'PF' : 'PJ'}}: R$ {{getItemPrice(item) | number:'1.2-2'}}
                </p>
              </div>
              <div class="flex items-center gap-2">
                <button (click)="decreaseQuantity(item)" 
                        class="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full text-lg">−</button>
                <span class="w-8 text-center font-medium">{{item.quantity}}</span>
                <button (click)="increaseQuantity(item)" 
                        class="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full text-lg">+</button>
              </div>
              <div class="ml-4 text-right">
                <p class="font-semibold text-burgundy-900">R$ {{getItemTotal(item) | number:'1.2-2'}}</p>
                <button (click)="removeFromCart(item.wine.id)" 
                        class="text-sm text-red-500 hover:text-red-700 mt-1">
                  Remover
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h3 class="font-serif text-xl font-semibold text-burgundy-900 mb-4">Resumo do Pedido</h3>
            
            <div class="space-y-3 mb-6">
              <div class="flex justify-between text-gray-600">
                <span>Subtotal ({{cart.length}} itens)</span>
                <span>R$ {{subtotal | number:'1.2-2'}}</span>
              </div>
              <div *ngIf="clubDiscount > 0" class="flex justify-between text-green-600">
                <span>Desconto Sócio ({{clubDiscount}}%)</span>
                <span>-R$ {{discountAmount | number:'1.2-2'}}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Frete</span>
                <span class="text-green-600">Grátis</span>
              </div>
              <div class="border-t pt-3 flex justify-between font-bold text-burgundy-900">
                <span>Total</span>
                <span>R$ {{total | number:'1.2-2'}}</span>
              </div>
            </div>

            <button (click)="simulatePayPal()" 
                    class="w-full bg-yellow-500 hover:bg-yellow-400 text-burgundy-900 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h14.142c2.26 0 3.847 1.645 3.847 3.699 0 2.158-1.145 3.783-3.847 3.783h-2.16v6.388a6.254 6.254 0 0 1-2.17 4.905l-1.52 1.377a.64.64 0 0 1-.475.18H7.076v-.015z"/>
              </svg>
              Pagar com PayPal (Simulado)
            </button>

            <p *ngIf="paypalMessage" class="mt-4 p-3 bg-blue-50 text-blue-700 text-sm rounded text-center">
              {{paypalMessage}}
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CheckoutComponent {
  private appState = inject(AppStateService);
  private subscription = new Subscription();
  
  cart: CartItem[] = [];
  clientType: 'PF' | 'PJ' = 'PF';
  subtotal = 0;
  clubDiscount = 0;
  discountAmount = 0;
  total = 0;
  paypalMessage = '';

  ngOnInit() {
    this.subscription.add(
      this.appState.cart$.subscribe(cart => {
        this.cart = cart;
        this.calculateTotals();
      })
    );

    this.subscription.add(
      this.appState.clientType$.subscribe(type => {
        this.clientType = type;
        this.calculateTotals();
      })
    );

    this.subscription.add(
      this.appState.isLoggedIn$.subscribe(() => {
        this.clubDiscount = this.appState.getClubDiscount();
        this.calculateTotals();
      })
    );

    this.subscription.add(
      this.appState.clubPlan$.subscribe(() => {
        this.clubDiscount = this.appState.getClubDiscount();
        this.calculateTotals();
      })
    );

    this.clubDiscount = this.appState.getClubDiscount();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  calculateTotals() {
    this.subtotal = this.cart.reduce((sum, item) => {
      const price = this.clientType === 'PF' ? item.wine.pricePF : item.wine.pricePJ;
      return sum + price * item.quantity;
    }, 0);
    this.discountAmount = this.subtotal * (this.clubDiscount / 100);
    this.total = this.subtotal - this.discountAmount;
  }

  getItemPrice(item: CartItem): number {
    const price = this.clientType === 'PF' ? item.wine.pricePF : item.wine.pricePJ;
    return price * (1 - this.clubDiscount / 100);
  }

  getItemTotal(item: CartItem): number {
    return this.getItemPrice(item) * item.quantity;
  }

  increaseQuantity(item: CartItem) {
    this.appState.updateCartQuantity(item.wine.id, item.quantity + 1);
  }

  decreaseQuantity(item: CartItem) {
    this.appState.updateCartQuantity(item.wine.id, item.quantity - 1);
  }

  removeFromCart(wineId: string) {
    this.appState.removeFromCart(wineId);
  }

  simulatePayPal() {
    const message = `🔵 [PayPal Integration - SIMULATED]
    Transaction: #${Date.now()}
    Items: ${this.cart.length}
    Total: R$ ${this.total.toFixed(2)}
    Client Type: ${this.clientType}
    ${this.clubDiscount > 0 ? `Club Discount: ${this.clubDiscount}%` : ''}`;
    console.log(message);
    this.paypalMessage = 'Pagamento simulado com sucesso! Em produção, você seria redirecionado ao PayPal.';
    
    setTimeout(() => {
      this.appState.clearCart();
    }, 2000);
  }
}