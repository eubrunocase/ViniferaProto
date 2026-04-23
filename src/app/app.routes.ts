import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { CatalogoComponent } from './features/catalogo/catalogo.component';
import { ClubeComponent } from './features/clube/clube.component';
import { QuemSomosComponent } from './features/quem-somos/quem-somos.component';
import { CheckoutComponent } from './features/checkout/checkout.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'catalogo', component: CatalogoComponent },
  { path: 'clube', component: ClubeComponent },
  { path: 'quem-somos', component: QuemSomosComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: '**', redirectTo: '' }
];