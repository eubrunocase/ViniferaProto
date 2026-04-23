import { Directive, ElementRef, inject, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { AppStateService } from '../../core/services/app-state.service';

@Directive({
  selector: '[appClubPricing]',
  standalone: true
})
export class ClubPricingDirective implements OnDestroy {
  private appState = inject(AppStateService);
  private el = inject(ElementRef);
  private subscription = new Subscription();

  constructor() {
    this.subscription.add(
      this.appState.isLoggedIn$.subscribe(() => {
        this.updatePricingStyle();
      })
    );

    this.subscription.add(
      this.appState.clubPlan$.subscribe(() => {
        this.updatePricingStyle();
      })
    );

    this.updatePricingStyle();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private updatePricingStyle(): void {
    const isLoggedIn = this.appState.isLoggedIn;
    const discount = this.appState.getClubDiscount();

    if (isLoggedIn && discount > 0) {
      this.el.nativeElement.classList.add('text-gold-600', 'line-through');
    } else {
      this.el.nativeElement.classList.remove('text-gold-600', 'line-through');
    }
  }
}