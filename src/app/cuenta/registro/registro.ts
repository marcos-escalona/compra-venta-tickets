import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../servicios/api-usuarios';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class RegistroComponent {
  email = '';
  pwd1 = '';
  pwd2 = '';
  showPwd1 = false;
  showPwd2 = false;
  loading = false;
  error = '';
  success = '';

  constructor(private auth: AuthService, private cdRef: ChangeDetectorRef) {}

  get hasUpper(): boolean { return /[A-Z]/.test(this.pwd1); }
  get hasNumber(): boolean { return /[0-9]/.test(this.pwd1); }
  get hasSpecial(): boolean { return /[!@#$%^&*]/.test(this.pwd1); }

  onSubmit(): void {
    this.error = '';
    this.success = '';
    this.loading = true;

    this.auth.register(this.email, this.pwd1, this.pwd2).subscribe({
      next: (msg) => {
        this.loading = false;
        this.success = msg || 'Cuenta creada. Revisa tu correo para confirmar.';
        this.cdRef.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 409) {
          this.error = 'Este correo ya está registrado.';
        } else if (err.status === 400) {
          this.error = err.error || 'La contraseña no cumple los requisitos.';
        } else {
          this.error = 'Error al registrar. Inténtalo de nuevo.';
        }
        this.cdRef.detectChanges();
      }
    });
  }
}