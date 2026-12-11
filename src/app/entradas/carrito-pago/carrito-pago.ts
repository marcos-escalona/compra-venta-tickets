import { Component, OnInit, AfterViewInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';
import { ApiEntradasService } from '../servicios/api-entradas';
import { Entrada } from '../../modelos/entrada';
import { Espectaculo } from '../../modelos/espectaculo';

declare const Stripe: any;

@Component({
  selector: 'app-carrito-pago',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  templateUrl: './carrito-pago.html',
  styleUrl: './carrito-pago.css'
})
export class CarritoPagoComponent implements OnInit, AfterViewInit, OnDestroy {
  espectaculo: Espectaculo | null = null;
  entradas: Entrada[] = [];
  tokensEntrada: string[] = [];

  error = '';
  success = '';
  pagando = false;
  stripeReady = false;
  stripeError = '';

  private stripe: any;
  private elements: any;
  private cardNumber: any;
  private cardExpiry: any;
  private cardCvc: any;
  private clientSecret = '';

  readonly STRIPE_PK = 'pk_test_51TVSk4PgdQRbunPZLnW1xxjOTbGu6sZeXKdQ5B3idAnOCamNNwuAr1bElVkL56Tad9lpNdQO2BeUgQ7HUClsbJPQ00IOPeDmkT';

  constructor(private api: ApiEntradasService, private router: Router, private cdRef: ChangeDetectorRef) {
    const nav = this.router.getCurrentNavigation();
    let state = nav?.extras?.state;

    if (!state || !state['espectaculo']) {
      const guardado = sessionStorage.getItem('carritoPendiente');
      if (guardado) {
        state = JSON.parse(guardado);
      }
    }

    this.espectaculo = state?.['espectaculo'] ?? null;
    this.tokensEntrada = state?.['tokensEntrada'] ?? [];
    this.entradas = state?.['entradas'] ?? [];

    if (this.espectaculo) {
      sessionStorage.removeItem('carritoPendiente');
    }
  }

  ngOnInit(): void {
    console.log('Tokens recibidos en el carrito:', this.tokensEntrada);
    console.log('Entradas recibidas en el carrito:', this.entradas);
    if (!this.espectaculo || this.tokensEntrada.length === 0) {
      this.router.navigate(['/entradas/taquilla']);
      return;
    }
    // Preparar pago con el backend para obtener el clientSecret de Stripe
    this.api.prepararPago(this.tokensEntrada).subscribe({
      next: (secret) => { this.clientSecret = secret; this.cdRef.detectChanges(); },
      error: (err) => { this.error = err.error || 'Error al preparar el pago.'; this.cdRef.detectChanges(); }
    });
  }

  ngAfterViewInit(): void {
    // Esperamos a que Stripe esté cargado
    const check = setInterval(() => {
      if (typeof Stripe !== 'undefined') {
        clearInterval(check);
        this.initStripe();
        this.cdRef.detectChanges();
      }
    }, 300);
  }

  ngOnDestroy(): void {
    this.cardNumber?.destroy();
    this.cardExpiry?.destroy();
    this.cardCvc?.destroy();
  }

  private initStripe(): void {
    this.stripe = Stripe(this.STRIPE_PK);
    this.elements = this.stripe.elements();

    const style = {
      base: {
        color: '#ffffff',
        fontSize: '14px',
        fontFamily: 'sans-serif',
        '::placeholder': { color: '#888' }
      },
      invalid: { color: '#ff5252' }
    };

    // AQUÍ ESTÁ EL CAMBIO: Se añade disableLink: true
    this.cardNumber = this.elements.create('cardNumber', { style, disableLink: true });
    this.cardExpiry = this.elements.create('cardExpiry', { style });
    this.cardCvc    = this.elements.create('cardCvc', { style });

    this.cardNumber.mount('#card-number-element');
    this.cardExpiry.mount('#card-expiry-element');
    this.cardCvc.mount('#card-cvc-element');

    this.cardNumber.on('change', (e: any) => { this.stripeError = e.error?.message ?? ''; this.cdRef.detectChanges(); });
    this.stripeReady = true;
    this.cdRef.detectChanges();
  }

  get totalPrecio(): number {
    return this.entradas.reduce((sum, e) => sum + e.precio, 0);
  }

  getDescripcion(e: any): string {
    if (e.fila !== undefined && e.fila !== null) {
      let desc = `Fila ${e.fila} · Butaca ${e.columna}`;
      if (e.planta) {
        desc = `Planta ${e.planta} · ` + desc;
      }
      return desc;
    }

    if (e.zona !== undefined && e.zona !== null) {
      return `Sector General · Zona ${e.zona}`;
    }

    return 'Entrada General';
  }

  async pagar(): Promise<void> {
    if (!this.clientSecret) {
      this.error = 'El pago aún no está listo. Espera un momento.';
      return;
    }
    this.pagando = true;
    this.error = '';
    this.stripeError = '';

    const result = await this.stripe.confirmCardPayment(this.clientSecret, {
      payment_method: { card: this.cardNumber }
    });

    if (result.error) {
      this.stripeError = result.error.message;
      this.pagando = false;
      this.cdRef.detectChanges();
      return;
    }

    // Pago completado, llamar al backend para finalizar la compra
    const paymentIntentId = result.paymentIntent.id;
    const userToken = localStorage.getItem('auth_token') ?? ''; 
    const colaToken = sessionStorage.getItem('colaToken') ?? '';

    this.api.comprar(userToken, this.espectaculo!.id, paymentIntentId, colaToken, this.tokensEntrada).subscribe({
      next: () => {
        this.pagando = false;
        this.success = '¡Compra completada! Recibirás un email con tus entradas.';
        this.cdRef.detectChanges();
        setTimeout(() => this.router.navigate(['/entradas/taquilla']), 3000);
      },
      error: (err) => { 
       this.pagando = false;
        this.error = err.error || 'Error al finalizar la compra.';
        this.cdRef.detectChanges();
      }
    });
  }

  volver(): void {
    this.router.navigate(['/entradas/seleccion'], { state: { espectaculo: this.espectaculo } });
  }
}