import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaquillaComponent } from './taquilla/taquilla';
import { SeleccionComponent } from './seleccion/seleccion';
import { CarritoPagoComponent } from './carrito-pago/carrito-pago';
import { ColaVirtualComponent } from './cola-virtual/cola-virtual';

import { EntradasRoutingModule } from './entradas-routing-module';


@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    EntradasRoutingModule,
    
    TaquillaComponent,
    SeleccionComponent,
    CarritoPagoComponent,
    ColaVirtualComponent
  ]
})
export class EntradasModule { }
