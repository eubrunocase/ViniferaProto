import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/app-state.service';

@Component({
  selector: 'app-harmonization-filter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-burgundy-50 rounded-lg p-4 mb-6">
      <h3 class="font-serif text-lg font-semibold text-burgundy-900 mb-3">Harmonização</h3>
      <div class="flex flex-wrap gap-2">
        <button *ngFor="let filter of filters"
                (click)="toggleFilter(filter.id)"
                [class]="isActive(filter.id) ? 'bg-burgundy-700 text-white' : 'bg-white text-burgundy-700 hover:bg-burgundy-100'"
                class="flex items-center gap-2 px-4 py-2 rounded-full transition-colors font-medium border border-burgundy-200">
          <span class="text-xl">{{filter.icon}}</span>
          <span class="hidden sm:inline">{{filter.label}}</span>
        </button>
      </div>
    </div>
  `
})
export class HarmonizationFilterComponent {
  private appState = inject(AppStateService);
  
  activeFilters: string[] = [];

  filters = [
    { id: 'queijo', label: 'Queijo', icon: '🧀' },
    { id: 'carne', label: 'Carne', icon: '🥩' },
    { id: 'massa', label: 'Massa', icon: '🍝' },
    { id: 'frutos-do-mar', label: 'Frutos do Mar', icon: '🦐' },
    { id: 'sobremesa', label: 'Sobremesa', icon: '🍰' }
  ];

  ngOnInit() {
    this.appState.harmonizationFilter$.subscribe(filters => {
      this.activeFilters = filters;
    });
  }

  isActive(filterId: string): boolean {
    return this.activeFilters.includes(filterId);
  }

  toggleFilter(filterId: string) {
    this.appState.toggleHarmonizationFilter(filterId);
  }
}