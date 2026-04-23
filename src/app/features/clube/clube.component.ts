import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppStateService } from '../../core/services/app-state.service';
import { CLUB_PLANS_MOCK } from '../../core/mocks/club-plans.mock';

@Component({
  selector: 'app-clube',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <div class="text-center mb-12">
        <h1 class="font-serif text-3xl md:text-4xl font-bold text-burgundy-900 mb-4">Clube do Vinho</h1>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Seja um associado e aproveite descontos exclusivos, eventos especiais e muito mais.
        </p>
      </div>

      <div *ngIf="!isLoggedIn" class="bg-burgundy-50 p-6 rounded-lg mb-12 max-w-md mx-auto">
        <h3 class="font-serif text-xl font-semibold text-burgundy-900 mb-4 text-center">
          Acesso do Associado
        </h3>
        <form (ngSubmit)="login()">
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
            <input type="email" [(ngModel)]="email" name="email" 
                   class="w-full px-4 py-2 border border-burgundy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy-500"
                   placeholder="seu@email.com">
          </div>
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Senha</label>
            <input type="password" [(ngModel)]="password" name="password"
                   class="w-full px-4 py-2 border border-burgundy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy-500"
                   placeholder="••••••••">
          </div>
          <button type="submit" class="w-full bg-burgundy-700 hover:bg-burgundy-800 text-white py-2 px-4 rounded-lg font-medium transition-colors">
            Entrar
          </button>
          <p class="text-xs text-gray-500 mt-2 text-center">Demo: qualquer e-mail e senha</p>
        </form>
      </div>

      <div *ngIf="isLoggedIn" class="bg-green-50 p-4 rounded-lg mb-12 max-w-md mx-auto text-center">
        <p class="text-green-800 font-medium">✓ Bem-vindo, associado {{clubPlan || 'Vinifera'}}!</p>
        <p class="text-sm text-green-600">Seu desconto: {{getDiscount()}}%</p>
        <button (click)="logout()" class="mt-2 text-sm text-burgundy-700 hover:text-burgundy-900 underline">
          Sair
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div *ngFor="let plan of plans" 
             [class]="getPlanClasses(plan.id)">
          <div class="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
            <div [class]="getHeaderClasses(plan.id) + ' py-6 text-center'">
              <h3 class="font-serif text-2xl font-bold mb-1">{{plan.name}}</h3>
              <p class="text-4xl font-bold">
                R$ {{plan.monthlyPrice.toFixed(2).replace('.', ',') }}
              </p>
              <p class="text-sm opacity-80">por mês</p>
            </div>
            <div class="p-6 flex-grow">
              <ul class="space-y-3">
                <li *ngFor="let benefit of plan.benefits" class="flex items-start gap-2">
                  <span class="text-green-500">✓</span>
                  <span class="text-sm text-gray-700">{{benefit}}</span>
                </li>
              </ul>
            </div>
            <div class="p-6 pt-0">
              <button (click)="selectPlan(plan.id)"
                      [class]="getButtonClasses(plan.id) + ' w-full py-3 rounded-lg font-semibold transition-colors'">
                Selecionar Plano
              </button>
            </div>
          </div>
        </div>
      </div>

      <section class="bg-burgundy-50 rounded-xl p-6 md:p-8">
        <h2 class="font-serif text-2xl font-bold text-burgundy-900 mb-6 text-center">
          Tabela Comparativa dos Planos
        </h2>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-burgundy-200">
                <th class="text-left py-3 px-4 font-semibold text-burgundy-900">Benefício</th>
                <th class="text-center py-3 px-4 font-semibold text-burgundy-600">Bronze</th>
                <th class="text-center py-3 px-4 font-semibold text-burgundy-500">Prata</th>
                <th class="text-center py-3 px-4 font-semibold text-gold-600">Ouro</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-burgundy-100">
                <td class="py-3 px-4 text-gray-700">Desconto</td>
                <td class="text-center py-3 px-4">5%</td>
                <td class="text-center py-3 px-4">10%</td>
                <td class="text-center py-3 px-4 font-semibold text-gold-600">15%</td>
              </tr>
              <tr class="border-b border-burgundy-100">
                <td class="py-3 px-4 text-gray-700">Eventos de tasting</td>
                <td class="text-center py-3 px-4">Mensais</td>
                <td class="text-center py-3 px-4">Quinzenais</td>
                <td class="text-center py-3 px-4 font-semibold">Semanais</td>
              </tr>
              <tr class="border-b border-burgundy-100">
                <td class="py-3 px-4 text-gray-700">Frete grátis</td>
                <td class="text-center py-3 px-4">-</td>
                <td class="text-center py-3 px-4">Acima de R$ 200</td>
                <td class="text-center py-3 px-4 font-semibold">Ilimitado</td>
              </tr>
              <tr class="border-b border-burgundy-100">
                <td class="py-3 px-4 text-gray-700">Garrafas surpresa</td>
                <td class="text-center py-3 px-4">-</td>
                <td class="text-center py-3 px-4">1/mês</td>
                <td class="text-center py-3 px-4 font-semibold">2/mês</td>
              </tr>
              <tr>
                <td class="py-3 px-4 text-gray-700">Consultoria</td>
                <td class="text-center py-3 px-4">-</td>
                <td class="text-center py-3 px-4">-</td>
                <td class="text-center py-3 px-4 font-semibold text-gold-600">✓</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `
})
export class ClubeComponent {
  private appState = inject(AppStateService);
  
  plans = CLUB_PLANS_MOCK;
  isLoggedIn = false;
  clubPlan: string | null = null;
  email = '';
  password = '';

  ngOnInit() {
    this.appState.isLoggedIn$.subscribe(status => this.isLoggedIn = status);
    this.appState.clubPlan$.subscribe(plan => this.clubPlan = plan);
  }

  login() {
    this.appState.setLoggedIn(true);
    this.appState.setClubPlan('prata');
  }

  logout() {
    this.appState.setLoggedIn(false);
    this.appState.setClubPlan(null);
  }

  getDiscount(): number {
    return this.appState.getClubDiscount();
  }

  selectPlan(planId: string | null) {
    if (!planId) return;
    this.appState.setClubPlan(planId as any);
    if (!this.isLoggedIn) {
      this.login();
    }
  }

  getPlanClasses(planId: string | null): string {
    return planId === 'ouro' ? 'transform scale-105' : '';
  }

  getHeaderClasses(planId: string | null): string {
    const classes: Record<string, string> = {
      bronze: 'bg-burgundy-700 text-white',
      prata: 'bg-burgundy-800 text-white',
      ouro: 'bg-gradient-to-r from-gold-500 to-gold-600 text-burgundy-900'
    };
    return classes[planId || ''] || '';
  }

  getButtonClasses(planId: string | null): string {
    const classes: Record<string, string> = {
      bronze: 'bg-burgundy-700 hover:bg-burgundy-800 text-white',
      prata: 'bg-burgundy-800 hover:bg-burgundy-900 text-white',
      ouro: 'bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-burgundy-900'
    };
    return classes[planId || ''] || '';
  }
}