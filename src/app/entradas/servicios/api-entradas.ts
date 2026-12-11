import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Espectaculo } from '../../modelos/espectaculo';
import { Entrada } from '../../modelos/entrada';
import { Escenario } from '../../modelos/escenario';

const BASE = 'http://localhost:8080';

@Injectable({ providedIn: 'root' })
export class ApiEntradasService {

  constructor(private http: HttpClient) {}

  // buscar entradas por artista o fecha

  getEscenarios(): Observable<Escenario[]> {
    return this.http.get<Escenario[]>(`${BASE}/busqueda/getEscenarios`);
  }

  getEspectaculos(artista: string): Observable<Espectaculo[]> {
    return this.http.get<Espectaculo[]>(`${BASE}/busqueda/getEspectaculos`, {
      params: new HttpParams().set('artista', artista)
    });
  }

  getEspectaculosPorFecha(fecha: string): Observable<Espectaculo[]> {
    return this.http.get<Espectaculo[]>(`${BASE}/busqueda/getEspectaculosPorFecha`, {
      params: new HttpParams().set('fecha', fecha)
    });
  }

  getEntradas(espectaculoId: number): Observable<Entrada[]> {
    return this.http.get<Entrada[]>(`${BASE}/busqueda/getEntradas`, {
      params: new HttpParams().set('espectaculoid', espectaculoId)
    });
  }

  getEntradasLibres(espectaculoId: number): Observable<Entrada[]> {
    return this.http.get<Entrada[]>(`${BASE}/busqueda/getEntradasLibres`, {
      params: new HttpParams().set('espectaculoid', espectaculoId)
    });
  }

  // Reservas

  reservar(idEntrada: number, tokenRecibido?: string): Observable<string> {
    let params = new HttpParams().set('idEntrada', idEntrada);
    if (tokenRecibido) params = params.set('tokenRecibido', tokenRecibido);
    return this.http.put(`${BASE}/reservas/reservar`, null, {
      params,
      responseType: 'text'
    });
  }

  // Cola

  entrarCola(espectaculoId: number): Observable<number> {
    return this.http.post<number>(`${BASE}/colas/entrar`, null, {
      params: new HttpParams().set('espectaculoId', espectaculoId),
      withCredentials: true
    });
  }

  getPosicionCola(espectaculoId: number): Observable<number> {
    return this.http.get<number>(`${BASE}/colas/posicion`, {
      params: new HttpParams().set('espectaculoId', espectaculoId),
      withCredentials: true
    });
  }

  salirCola(espectaculoId: number): Observable<string> {
    return this.http.delete(`${BASE}/colas/salir`, {
      params: new HttpParams().set('espectaculoId', espectaculoId),
      responseType: 'text',
      withCredentials: true
    });
  }

  // Pagos

  prepararPago(tokensEntrada: string[]): Observable<string> {
  const headers = new HttpHeaders().set('Content-Type', 'application/json');

    return this.http.post(`${BASE}/pagos/prepararPago`, JSON.stringify(tokensEntrada), {
      headers,
      responseType: 'text'
    });
  }

  comprar(
    userToken: string,
    espectaculoId: number,
    paymentIntentId: string,
    colaToken: string,
    tokensEntrada: string[]
  ): Observable<string> {
    const params = new HttpParams()
      .set('userToken', userToken)
      .set('espectaculoId', espectaculoId)
      .set('paymentIntentId', paymentIntentId)
      .set('colaToken', colaToken);

    const headers = new HttpHeaders().set('Content-Type', 'application/json');

    return this.http.put(`${BASE}/compras/comprar`, JSON.stringify(tokensEntrada), {
      headers,
      params,
      responseType: 'text',
      withCredentials: true
    });
  }
}
