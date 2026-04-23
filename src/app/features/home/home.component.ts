import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { WineCardComponent } from '../../shared/components/wine-card/wine-card.component';
import { WINE_DATA_MOCK } from '../../core/mocks/wine-data.mock';
import { Wine } from '../../core/models/wine.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, WineCardComponent],
  template: `
    <!-- RNF01: Injetar meta tags de SEO aqui -->
    <!-- Ex: <title>Vinifera Imports - Vinhos Premium</title> -->
    <!-- Ex: <meta name="description" content="..."> -->
    
    <section class="relative overflow-hidden text-white py-20 px-4 fade-up">
      <div
        class="absolute inset-0 bg-cover bg-center"
        style="background-image: url('https://images.unsplash.com/photo-1470158499416-75be9aa0c4db?auto=format&fit=crop&w=1800&q=80'); filter: brightness(0.48) saturate(0.9) contrast(1.08); transform: scale(1.03);">
      </div>
      <div class="absolute inset-0 bg-black/35"></div>
      <div class="absolute inset-0 bg-gradient-to-br from-burgundy-950/86 via-burgundy-900/84 to-burgundy-800/88"></div>
      <div class="absolute inset-0" style="background: radial-gradient(circle at 50% 42%, rgba(255,255,255,0.06) 0%, rgba(14,7,10,0.38) 48%, rgba(10,4,7,0.75) 100%);"></div>

      <div class="container mx-auto text-center relative z-10">
        <h1 class="font-serif text-4xl md:text-6xl font-bold mb-4">
          Vinhos que contam <span class="text-gold-400">histórias</span>
        </h1>
        <p class="text-lg md:text-xl text-burgundy-100 mb-8 max-w-2xl mx-auto">
          Descubra nossa seleção exclusiva de vinhos premium de diversas regiões do mundo. 
          Para você ou seu negócio.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a routerLink="/catalogo" class="bg-gold-500 hover:bg-gold-400 text-burgundy-900 px-8 py-3 rounded-full font-semibold transition-colors">
            Ver Catálogo
          </a>
          <a routerLink="/clube" class="border-2 border-white hover:bg-white hover:text-burgundy-900 px-8 py-3 rounded-full font-semibold transition-colors">
            Clube do Vinho
          </a>
        </div>
      </div>
    </section>

    <section class="container mx-auto px-4 py-12 fade-up" style="animation-delay: 120ms;">
      <div class="text-center mb-10">
        <h2 class="font-serif text-3xl font-bold text-burgundy-900 mb-2">Destaques</h2>
        <p class="text-gray-600">Nossos rótulos mais especiais para você</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <app-wine-card *ngFor="let wine of featuredWines" [wine]="wine"></app-wine-card>
      </div>
    </section>

    <section class="bg-burgundy-50 py-12 px-4 fade-up" style="animation-delay: 240ms;">
      <div class="container mx-auto">
        <div class="text-center mb-10">
          <h2 class="font-serif text-3xl font-bold text-burgundy-900 mb-2">Por que escolher a Vinifera?</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white p-6 rounded-lg shadow-md text-center">
            <div class="text-4xl mb-4">🍷</div>
            <h3 class="font-serif text-xl font-semibold text-burgundy-900 mb-2">Qualidade Premium</h3>
            <p class="text-gray-600">Seleção rigorosa dos melhores rótulos do mundo.</p>
          </div>
          <div class="bg-white p-6 rounded-lg shadow-md text-center">
            <div class="text-4xl mb-4">🚚</div>
            <h3 class="font-serif text-xl font-semibold text-burgundy-900 mb-2">Entrega Segura</h3>
            <p class="text-gray-600">Transporte especializado com controle de temperatura.</p>
          </div>
          <div class="bg-white p-6 rounded-lg shadow-md text-center">
            <div class="text-4xl mb-4">💎</div>
            <h3 class="font-serif text-xl font-semibold text-burgundy-900 mb-2">Preços Exclusivos</h3>
            <p class="text-gray-600">Condições especiais para pessoa física e jurídica.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="container mx-auto px-4 py-12 fade-up" style="animation-delay: 320ms;">
      <div class="max-w-4xl mx-auto bg-gradient-to-r from-burgundy-50 to-ice-100 border border-burgundy-100 rounded-2xl p-6 md:p-8 shadow-md">
        <div class="text-center mb-6">
          <h2 class="font-serif text-3xl font-bold text-burgundy-900 mb-2">Recomendações de Harmonização</h2>
          <p class="text-gray-600">Escolha um rótulo e veja sugestões de degustação para elevar sua experiência.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div>
            <label for="wine-select" class="block text-sm font-semibold text-burgundy-900 mb-2">Selecione um vinho</label>
            <select
              id="wine-select"
              [(ngModel)]="selectedWineId"
              (change)="updateRecommendation()"
              class="w-full px-4 py-3 rounded-lg border border-burgundy-200 bg-white focus:outline-none focus:ring-2 focus:ring-burgundy-500">
              <option [ngValue]="''">Escolha um rótulo</option>
              <option *ngFor="let wine of allWines" [ngValue]="wine.id">{{wine.name}} ({{wine.year}})</option>
            </select>

            <div *ngIf="selectedWine" class="mt-4 p-4 bg-white rounded-lg border border-burgundy-100">
              <p class="font-serif text-lg text-burgundy-900 mb-1">{{selectedWine.name}}</p>
              <p class="text-sm text-gray-600">{{selectedWine.region}} • {{selectedWine.type | titlecase}}</p>
            </div>
          </div>

          <div class="bg-white rounded-lg border border-burgundy-100 p-5 min-h-[200px]">
            <p class="text-sm text-gray-500 mb-2" *ngIf="!recommendation">Selecione um vinho para receber uma sugestão personalizada.</p>

            <div *ngIf="recommendation" class="space-y-3">
              <h3 class="font-serif text-xl text-burgundy-900">Sugestão do Sommelier</h3>
              <p class="text-gray-700">{{recommendation.intro}}</p>
              <p class="text-gray-700"><span class="font-semibold text-burgundy-900">Carne:</span> {{recommendation.meat}}</p>
              <p class="text-gray-700"><span class="font-semibold text-burgundy-900">Queijo:</span> {{recommendation.cheese}}</p>
              <p class="text-gray-600 text-sm italic">{{recommendation.tip}}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-burgundy-900 text-white py-12 px-4 fade-up" style="animation-delay: 420ms;">
      <div class="container mx-auto">
        <div class="text-center mb-8">
          <h2 class="font-serif text-3xl font-bold text-gold-400 mb-2">Canais de Contato</h2>
          <p class="text-burgundy-100">Fale com a equipe Vinifera pelos canais oficiais.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          <div class="rounded-xl bg-burgundy-800/70 border border-burgundy-700 p-5">
            <p class="text-gold-300 font-semibold mb-1">Atendimento Comercial</p>
            <p class="text-burgundy-100 text-sm">+55 (11) 4002-8922</p>
            <p class="text-burgundy-300 text-xs mt-2">Seg a Sex, 9h as 19h</p>
          </div>

          <div class="rounded-xl bg-burgundy-800/70 border border-burgundy-700 p-5">
            <p class="text-gold-300 font-semibold mb-1">E-mail</p>
            <p class="text-burgundy-100 text-sm">contato@vinifera.com.br</p>
            <p class="text-burgundy-300 text-xs mt-2">Resposta em ate 24h uteis</p>
          </div>

          <div class="rounded-xl bg-burgundy-800/70 border border-burgundy-700 p-5">
            <p class="text-gold-300 font-semibold mb-1">WhatsApp B2B</p>
            <p class="text-burgundy-100 text-sm">+55 (11) 99999-9999</p>
            <p class="text-burgundy-300 text-xs mt-2">Solicitacoes de orçamento PJ</p>
          </div>
        </div>
      </div>
    </section>

    <!-- RNF03: Pixel de conversão deve ser injetado aqui -->
    <!-- Ex: Google Ads Remarketing, Meta Pixel, etc. -->
  `
})
export class HomeComponent {
  allWines = WINE_DATA_MOCK;
  featuredWines = WINE_DATA_MOCK.slice(0, 3);
  selectedWineId = '';
  selectedWine: Wine | null = null;
  recommendation: {
    intro: string;
    meat: string;
    cheese: string;
    tip: string;
  } | null = null;

  private readonly recommendationByWineId: Record<string, { meat: string; cheese: string; tip: string }> = {
    W001: {
      meat: 'Bife Ancho maturado com manteiga de ervas',
      cheese: 'Queijo Gruyere curado',
      tip: 'Sirva o vinho por 20 minutos em decanter para abrir aromas de especiarias.'
    },
    W002: {
      meat: 'Lombo de porco com crosta de limao-siciliano',
      cheese: 'Queijo de cabra fresco',
      tip: 'Otimo entre 8°C e 10°C para manter a acidez vibrante.'
    },
    W003: {
      meat: 'Carpaccio de carne com azeite trufado',
      cheese: 'Brie cremoso',
      tip: 'Excelente para entradas frias e pratos leves de final de tarde.'
    },
    W004: {
      meat: 'Vitelo grelhado ao molho claro',
      cheese: 'Comte jovem',
      tip: 'Perfeito para brindes e harmonizacoes de textura delicada.'
    },
    W005: {
      meat: 'Costela bovina assada lentamente',
      cheese: 'Parmesao 24 meses',
      tip: 'Combine com pratos untuosos para equilibrar tanino e intensidade.'
    },
    W006: {
      meat: 'Pato laqueado com toque adocicado',
      cheese: 'Gorgonzola suave',
      tip: 'Combina muito bem com contrastes doce-salgado.'
    }
  };

  updateRecommendation(): void {
    this.selectedWine = this.allWines.find(wine => wine.id === this.selectedWineId) || null;

    if (!this.selectedWine) {
      this.recommendation = null;
      return;
    }

    const pair = this.recommendationByWineId[this.selectedWine.id];
    this.recommendation = {
      intro: `Para o rótulo ${this.selectedWine.name}, recomendamos uma harmonização que valoriza sua estrutura e aroma.`,
      meat: pair.meat,
      cheese: pair.cheese,
      tip: pair.tip
    };
  }
}