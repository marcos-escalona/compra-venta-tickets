import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CuentaRoutingModule } from './cuenta-routing-module';
import { LoginComponent } from './login/login';
import { RegistroComponent } from './registro/registro';
import { PerfilComponent } from './perfil/perfil';

@NgModule({
  declarations: [
  ],
  imports: [
    LoginComponent,
    RegistroComponent,
    PerfilComponent,
    
    CommonModule,
    FormsModule,
    CuentaRoutingModule
  ]
})
export class CuentaModule {}