import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TaquillaComponent } from './taquilla/taquilla';
import { SeleccionComponent } from './seleccion/seleccion';
import { CarritoPagoComponent } from './carrito-pago/carrito-pago';
import { ColaVirtualComponent } from './cola-virtual/cola-virtual';

const routes: Routes = [
  { path: '', redirectTo: 'taquilla', pathMatch: 'full' },
  { path: 'taquilla', component: TaquillaComponent },
  { path: 'seleccion', component: SeleccionComponent },
  { path: 'carrito-pago', component: CarritoPagoComponent },
  { path: 'cola-virtual', component: ColaVirtualComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EntradasRoutingModule { }
