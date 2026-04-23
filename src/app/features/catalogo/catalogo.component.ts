import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WineCardComponent } from '../../shared/components/wine-card/wine-card.component';
import { HarmonizationFilterComponent } from '../../shared/components/harmonization-filter/harmonization-filter.component';
import { WINE_DATA_MOCK } from '../../core/mocks/wine-data.mock';
import { AppStateService } from '../../core/services/app-state.service';
import { Wine } from '../../core/models/wine.model';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, WineCardComponent, HarmonizationFilterComponent],
  template: `
    <div class="container mx-auto px-4 py-8">
      <div class="mb-8">
        <h1 class="font-serif text-3xl font-bold text-burgundy-900 mb-2">Catálogo de Vinhos</h1>
        <p class="text-gray-600">Explore nossa seleção exclusiva</p>
      </div>

      <app-harmonization-filter></app-harmonization-filter>

      <div class="flex flex-wrap gap-4 mb-6">
        <select (change)="filterByType($event)" class="px-4 py-2 border border-burgundy-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy-500">
          <option value="">Todos os tipos</option>
          <option value="tinto">Tinto</option>
          <option value="branco">Branco</option>
          <option value="rosé">Rosé</option>
          <option value="espumante">Espumante</option>
        </select>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <app-wine-card *ngFor="let wine of filteredWines" [wine]="wine"></app-wine-card>
      </div>

      <div *ngIf="filteredWines.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">Nenhum vinho encontrado para os filtros selecionados.</p>
        <button (click)="clearFilters()" class="mt-4 text-burgundy-700 hover:text-burgundy-900 font-medium">
          Limpar filtros
        </button>
      </div>
    </div>
  `
})
export class CatalogoComponent {
  private appState = inject(AppStateService);
  
  private activeFilters: string[] = [];
  private typeFilter = signal<string>('');

  filteredWines: Wine[] = [];

  ngOnInit() {
    this.appState.harmonizationFilter$.subscribe(filters => {
      this.activeFilters = filters;
      this.applyFilters();
    });
  }

  filterByType(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.typeFilter.set(select.value);
    this.applyFilters();
  }

  applyFilters() {
    let wines = WINE_DATA_MOCK;

    if (this.activeFilters.length > 0) {
      wines = wines.filter(wine => 
        wine.harmonization.some(h => this.activeFilters.includes(h))
      );
    }

    if (this.typeFilter()) {
      wines = wines.filter(wine => wine.type === this.typeFilter());
    }

    this.filteredWines = wines;
  }

  clearFilters() {
    this.appState.setHarmonizationFilter([]);
    this.typeFilter.set('');
    this.applyFilters();
  }
}