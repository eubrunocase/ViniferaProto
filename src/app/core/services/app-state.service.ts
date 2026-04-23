import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ClientType, ClubPlan, CartItem, Wine } from '../models/wine.model';

@Injectable({
  providedIn: 'root'
})
export class AppStateService {
  private clientTypeSubject = new BehaviorSubject<ClientType>('PF');
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  private clubPlanSubject = new BehaviorSubject<ClubPlan>(null);
  private harmonizationFilterSubject = new BehaviorSubject<string[]>([]);
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);

  clientType$ = this.clientTypeSubject.asObservable();
  cart$ = this.cartSubject.asObservable();
  clubPlan$ = this.clubPlanSubject.asObservable();
  harmonizationFilter$ = this.harmonizationFilterSubject.asObservable();
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  get clientType(): ClientType {
    return this.clientTypeSubject.value;
  }

  get cart(): CartItem[] {
    return this.cartSubject.value;
  }

  get clubPlan(): ClubPlan {
    return this.clubPlanSubject.value;
  }

  get isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  get cartTotal(): number {
    const discount = this.getClubDiscount();
    return this.cart.reduce((total, item) => {
      const price = this.clientType === 'PF' ? item.wine.pricePF : item.wine.pricePJ;
      const discountedPrice = price * (1 - discount / 100);
      return total + discountedPrice * item.quantity;
    }, 0);
  }

  toggleClientType(): void {
    this.clientTypeSubject.next(this.clientType === 'PF' ? 'PJ' : 'PF');
  }

  setClientType(type: ClientType): void {
    this.clientTypeSubject.next(type);
  }

  addToCart(wine: Wine, quantity: number = 1): void {
    const currentCart = this.cartSubject.value;
    const existingIndex = currentCart.findIndex(item => item.wine.id === wine.id);

    if (existingIndex >= 0) {
      currentCart[existingIndex].quantity += quantity;
      this.cartSubject.next([...currentCart]);
    } else {
      this.cartSubject.next([...currentCart, { wine, quantity }]);
    }
  }

  removeFromCart(wineId: string): void {
    this.cartSubject.next(this.cart.filter(item => item.wine.id !== wineId));
  }

  clearCart(): void {
    this.cartSubject.next([]);
  }

  updateCartQuantity(wineId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(wineId);
      return;
    }
    const currentCart = this.cartSubject.value;
    const index = currentCart.findIndex(item => item.wine.id === wineId);
    if (index >= 0) {
      currentCart[index].quantity = quantity;
      this.cartSubject.next([...currentCart]);
    }
  }

  setClubPlan(plan: ClubPlan): void {
    this.clubPlanSubject.next(plan);
  }

  setLoggedIn(status: boolean): void {
    this.isLoggedInSubject.next(status);
  }

  getClubDiscount(): number {
    const discounts: Record<string, number> = {
      bronze: 5,
      prata: 10,
      ouro: 15
    };
    return this.isLoggedIn ? (discounts[this.clubPlan || ''] || 0) : 0;
  }

  setHarmonizationFilter(filters: string[]): void {
    this.harmonizationFilterSubject.next(filters);
  }

  toggleHarmonizationFilter(filter: string): void {
    const current = this.harmonizationFilterSubject.value;
    if (current.includes(filter)) {
      this.harmonizationFilterSubject.next(current.filter(f => f !== filter));
    } else {
      this.harmonizationFilterSubject.next([...current, filter]);
    }
  }

  requestWhatsAppQuote(wine: Wine): void {
    const message = encodeURIComponent(
      `Olá! Gostaria de solicitar um orçamento para:\n\n` +
      `*Vinho:* ${wine.name}\n` +
      `*SKU:* ${wine.id}\n` +
      `*Tipo:* ${wine.type}\n` +
      `*Região:* ${wine.region}`
    );
    console.log(`[WhatsApp B2B Quote Request] SKU: ${wine.id} - ${wine.name}`);
    console.log(`WhatsApp URL: https://wa.me/5511999999999?text=${message}`);
  }
}