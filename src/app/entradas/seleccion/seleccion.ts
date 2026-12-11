import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ApiEntradasService } from '../servicios/api-entradas';
import { Entrada } from '../../modelos/entrada';
import { Espectaculo } from '../../modelos/espectaculo';

@Component({
  selector: 'app-seleccion',
  standalone: true,
  imports: [CommonModule, RouterLink, DecimalPipe],
  templateUrl: './seleccion.html',
  styleUrl: './seleccion.css'
})
export class SeleccionComponent implements OnInit {
  espectaculo: Espectaculo | null = null;
  entradas: Entrada[] = [];
  seleccionadas: Entrada[] = [];
  loading = false;
  reservando = false;
  error = '';
  success = '';

  constructor(private api: ApiEntradasService, private router: Router, private cdRef: ChangeDetectorRef) {
    const nav = this.router.getCurrentNavigation();
    this.espectaculo = nav?.extras?.state?.['espectaculo'] ?? null;
  }

  ngOnInit(): void {
    if (!this.espectaculo) {
      this.router.navigate(['/entradas/taquilla']);
      return;
    }
    this.loading = true;
    this.api.getEntradas(this.espectaculo.id).subscribe({
      next: (data) => { this.entradas = data; this.loading = false; this.cdRef.detectChanges(); },
      error: () => { this.error = 'Error al cargar las entradas.'; this.loading = false; this.cdRef.detectChanges(); }
    });
  }

  // Precisa

  get tieneAsientos(): boolean {
    return this.entradas.some(e => e.fila != null);
  }

  get filas(): number[] {
    const fs = [...new Set(this.entradas.filter(e => e.fila != null).map(e => e.fila!))];
    return fs.sort((a, b) => a - b);
  }

  getEntradasFila(fila: number): Entrada[] {
    return this.entradas.filter(e => e.fila === fila).sort((a, b) => a.columna! - b.columna!);
  }

  // DeZona

  get tieneZonas(): boolean {
    return this.entradas.some(e => e.zona != null);
  }

  get zonas(): { zona: number }[] {
    const zs = [...new Set(this.entradas.filter(e => e.zona != null).map(e => e.zona!))];
    return zs.sort((a, b) => a - b).map(z => ({ zona: z }));
  }

  getEntradasZona(zona: number): Entrada[] {
    return this.entradas.filter(e => e.zona === zona);
  }

  // Selección 

  isSeleccionada(e: Entrada): boolean {
    return this.seleccionadas.some(s => s.id === e.id);
  }

  toggleSeleccion(e: Entrada): void {
    if (this.isSeleccionada(e)) {
      this.seleccionadas = this.seleccionadas.filter(s => s.id !== e.id);
    } else {
      this.seleccionadas = [...this.seleccionadas, e];
    }
  }

  get totalPrecio(): number {
    return this.seleccionadas.reduce((sum, e) => sum + e.precio, 0);
  }

  getDescripcionEntrada(e: any): string {
    if (e.fila !== undefined && e.fila !== null) {
      let desc = `Fila ${e.fila} · Asiento ${e.columna}`;
      if (e.planta) {
        desc = `Planta ${e.planta} · ` + desc;
      }
      return desc;
    }
    if (e.zona !== undefined && e.zona !== null) {
      return `Zona ${e.zona}`;
    }
    return `Entrada #${e.id}`;
  }

  // Reservar y pagos

  confirmarReserva(): void {
    this.error = '';
    this.reservando = true;
    const ids = this.seleccionadas.map(e => e.id);
    let sessionToken: string | undefined;
    let completadas = 0;
    const tokensObtenidos: string[] = [];

    const reservarUna = (idEntrada: number, token?: string) => {
      this.api.reservar(idEntrada, token).subscribe({
        next: (tok) => {
          tokensObtenidos.push(tok);
          if (!sessionToken) sessionToken = tok; // reutilizar el mismo token para las siguientes entradas
          completadas++;

          if (completadas === ids.length) {
            this.reservando = false;
            this.seleccionadas.forEach(e => e.estado = 'RESERVADA');

            const carritoState = {
              espectaculo: this.espectaculo,
              tokensEntrada: tokensObtenidos,
              entradas: this.seleccionadas
            };

            const userToken = localStorage.getItem('auth_token');
            
            if (userToken) {
              // si está logueado → ir directo al carrito de pago con el estado preparado
              this.router.navigate(['/entradas/carrito-pago'], { state: carritoState });
            } else {
              // No está logueado → ir al login guardando el estado del carrito
              sessionStorage.setItem('carritoPendiente', JSON.stringify(carritoState));
              this.router.navigate(['/cuenta/login'], {
                state: { redirectTo: '/entradas/carrito-pago', carritoState }
              });
            }
            this.cdRef.detectChanges();
          } else {
            reservarUna(ids[completadas], sessionToken);
            this.cdRef.detectChanges(); 
          }
        },
        error: (err) => {
          this.reservando = false;
          this.error = err.error || 'Error al reservar una entrada.';
          this.cdRef.detectChanges();
        }
      });
    };

    reservarUna(ids[0]);
  }
}