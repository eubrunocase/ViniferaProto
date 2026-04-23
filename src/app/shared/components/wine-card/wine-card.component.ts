import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Wine, ClientType } from '../../../core/models/wine.model';
import { AppStateService } from '../../../core/services/app-state.service';
import { ClubPricingDirective } from '../../directives/club-pricing.directive';

@Component({
  selector: 'app-wine-card',
  standalone: true,
  imports: [CommonModule, ClubPricingDirective],
  template: `
    <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div class="relative">
        <img [src]="wine.image" [alt]="wine.name" class="w-full h-48 object-cover">
        <span class="absolute top-2 right-2 bg-burgundy-800 text-white px-2 py-1 rounded text-xs font-medium">
          {{wine.type | titlecase}}
        </span>
      </div>
      
      <div class="p-4">
        <h3 class="font-serif text-lg font-semibold text-burgundy-900 mb-1">{{wine.name}}</h3>
        <p class="text-sm text-gray-600 mb-2">{{wine.region}} • {{wine.year}}</p>
        <p class="text-sm text-gray-500 mb-3 line-clamp-2">{{wine.description}}</p>
        
        <div class="flex flex-wrap gap-1 mb-3">
          <span *ngFor="let h of wine.harmonization" 
                class="text-xs px-2 py-1 bg-burgundy-50 text-burgundy-700 rounded-full">
            {{getHarmonizationIcon(h)}} {{h | titlecase}}
          </span>
        </div>
        
        <div class="flex items-center justify-between mb-4">
          <div>
            <p class="text-xs text-gray-500">PF: <span appClubPricing class="font-semibold text-burgundy-900">R$ {{getPrice('PF') | number:'1.2-2'}}</span></p>
            <p class="text-xs text-gray-500">PJ: <span appClubPricing class="font-semibold text-burgundy-700">R$ {{getPrice('PJ') | number:'1.2-2'}}</span></p>
          </div>
          <span class="text-xs text-gold-600 font-medium" *ngIf="clubDiscount > 0">
            -{{clubDiscount}}% Sócio
          </span>
        </div>
        
        <button *ngIf="clientType === 'PF'"
                (click)="addToCart()"
                class="w-full bg-burgundy-700 hover:bg-burgundy-800 text-white py-2 px-4 rounded transition-colors font-medium">
          Adicionar ao Carrinho
        </button>
        
        <button *ngIf="clientType === 'PJ'"
                (click)="requestQuote()"
                class="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition-colors font-medium flex items-center justify-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Orçamento via WhatsApp
        </button>
      </div>
    </div>
  `
})
export class WineCardComponent {
  @Input() wine!: Wine;
  
  private appState = inject(AppStateService);
  private subscription = new Subscription();
  clientType: ClientType = 'PF';
  clubDiscount = 0;

  ngOnInit() {
    this.subscription.add(
      this.appState.clientType$.subscribe(type => {
        this.clientType = type;
      })
    );

    this.subscription.add(
      this.appState.isLoggedIn$.subscribe(() => {
        this.clubDiscount = this.appState.getClubDiscount();
      })
    );

    this.subscription.add(
      this.appState.clubPlan$.subscribe(() => {
        this.clubDiscount = this.appState.getClubDiscount();
      })
    );

    this.clubDiscount = this.appState.getClubDiscount();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  getPrice(type: ClientType): number {
    const basePrice = type === 'PF' ? this.wine.pricePF : this.wine.pricePJ;
    return basePrice * (1 - this.clubDiscount / 100);
  }

  getHarmonizationIcon(type: string): string {
    const icons: Record<string, string> = {
      'queijo': '🧀',
      'carne': '🥩',
      'massa': '🍝',
      'frutos-do-mar': '🦐',
      'sobremesa': '🍰'
    };
    return icons[type] || '🍷';
  }

  addToCart() {
    this.appState.addToCart(this.wine);
  }

  requestQuote() {
    this.appState.requestWhatsAppQuote(this.wine);
  }
}