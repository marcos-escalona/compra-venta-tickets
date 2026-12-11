import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../servicios/api-usuarios';

@Component({
  selector: 'app-recuperar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './recuperar.html',
  styleUrl: './recuperar.css'
})
export class RecuperarComponent {
  email = '';
  loading = false;
  error = '';
  success = '';

  constructor(private auth: AuthService, private cdRef: ChangeDetectorRef) {}

  onSubmit(): void {
    this.error = '';
    this.loading = true;
    this.auth.forgotPassword(this.email).subscribe({
      next: (msg) => {
        this.loading = false;
        this.success = msg || 'Si el correo existe, recibirás un enlace en breve.';
        this.cdRef.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.success = 'Si el correo existe, recibirás un enlace en breve.';
        this.cdRef.detectChanges();
      }
    });
  }
}