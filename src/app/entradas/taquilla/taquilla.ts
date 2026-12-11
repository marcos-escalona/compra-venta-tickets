import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiEntradasService } from '../servicios/api-entradas';
import { Espectaculo } from '../../modelos/espectaculo';

@Component({
  selector: 'app-taquilla',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './taquilla.html',
  styleUrl: './taquilla.css'
})
export class TaquillaComponent {
  modo: 'artista' | 'fecha' = 'artista';
  busquedaArtista = '';
  busquedaFecha = '';
  espectaculos: Espectaculo[] = [];
  loading = false;
  error = '';
  buscado = false;

  constructor(private api: ApiEntradasService, private router: Router, private cdr: ChangeDetectorRef) {}

  buscar(): void {
    this.error = '';
    this.espectaculos = [];
    this.buscado = false;

    if (this.modo === 'artista') {
      if (!this.busquedaArtista.trim()) return;
      this.loading = true;
      this.api.getEspectaculos(this.busquedaArtista.trim()).subscribe({
        next: (data) => { this.espectaculos = data; this.loading = false; this.buscado = true; this.cdr.detectChanges();},
        error: () => { this.error = 'Error al buscar espectáculos.'; this.loading = false; this.cdr.detectChanges();}
      });
    } else {
      if (!this.busquedaFecha) return;
      // Convertimos la fecha del input a LocalDateTime 
      const fecha = new Date(this.busquedaFecha);
      const iso = fecha.toISOString().slice(0, 19); // "yyyy-MM-ddTHH:mm:ss"
      this.loading = true;
      this.api.getEspectaculosPorFecha(iso).subscribe({
        next: (data) => { this.espectaculos = data; this.loading = false; this.buscado = true; this.cdr.detectChanges(); },
        error: () => { this.error = 'Error al buscar por fecha.'; this.loading = false; this.cdr.detectChanges();}
      });
    }
  }

  seleccionar(e: Espectaculo): void {
    this.router.navigate(['/entradas/cola-virtual'], { state: { espectaculo: e } });
  }
}
