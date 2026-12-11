import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiEntradasService } from '../servicios/api-entradas';
import { Espectaculo } from '../../modelos/espectaculo';

@Component({
  selector: 'app-cola-virtual',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cola-virtual.html',
  styleUrl: './cola-virtual.css'
})
export class ColaVirtualComponent implements OnInit, OnDestroy {
  espectaculo: Espectaculo | null = null;
  posicion: number | null = null;
  entrado = false;
  loading = false;
  error = '';

  private intervalo: any;

  constructor(private api: ApiEntradasService, private router: Router, private cdr: ChangeDetectorRef) {
    const nav = this.router.getCurrentNavigation();
    this.espectaculo = nav?.extras?.state?.['espectaculo'] ?? null;
  }

  ngOnInit(): void {
    if (!this.espectaculo) {
      this.router.navigate(['/entradas/taquilla']);
    }
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalo);
  }

  entrarCola(): void {
    if (!this.espectaculo) return;
    this.loading = true;
    this.api.entrarCola(this.espectaculo.id).subscribe({
      next: (pos) => {
        this.posicion = pos;
        this.entrado = true;
        this.loading = false;
        
        this.iniciarPolling();
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status === 400) {
          this.irASeleccion();
        }else if (err.status === 403) {
          this.error = err.error?.message || err.error || 'La taquilla aún no está abierta.';
          this.cdr.detectChanges();
          setTimeout(() => {
            this.entrarCola();
          }, 5000); 
        } else {
          this.error = err.error?.message || err.error || 'Error al entrar en la cola.';
          this.loading = false;
          this.cdr.detectChanges();
        }
      }
    });
  }

  salirCola(): void {
    if (!this.espectaculo) return;
    clearInterval(this.intervalo);
    this.api.salirCola(this.espectaculo.id).subscribe({
      next: () => this.router.navigate(['/entradas/taquilla']),
      error: () => this.router.navigate(['/entradas/taquilla'])
    });
  }

  irASeleccion(): void {
    clearInterval(this.intervalo);
    this.router.navigate(['/entradas/seleccion'], { state: { espectaculo: this.espectaculo } });
  }

  get progresoPorc(): number {
    if (this.posicion === null || this.posicion === 0) return 100;
    return Math.max(5, 100 - this.posicion * 5);
  }

  private iniciarPolling(): void {
    this.intervalo = setInterval(() => this.actualizarPosicion(), 15000);
  }

  private actualizarPosicion(): void {
    if (!this.espectaculo) return;
    this.api.getPosicionCola(this.espectaculo.id).subscribe({
      next: (pos) => { 
        this.posicion = pos; 
        if (this.posicion === 0) {
          this.irASeleccion();
        }
        this.cdr.detectChanges(); 
      },
      error: () => {}
    });
  }
}
