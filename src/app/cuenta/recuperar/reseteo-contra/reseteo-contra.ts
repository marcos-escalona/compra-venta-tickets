import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../servicios/api-usuarios';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './reseteo-contra.html',
  styleUrl: './reseteo-contra.css'
})
export class ResetPasswordComponent {
  newPassword = '';
  showPwd = false;
  loading = false;
  error = '';
  success = '';
  private token = '';

  constructor(private auth: AuthService, private route: ActivatedRoute, private cdRef: ChangeDetectorRef) {
    this.token = this.route.snapshot.queryParams['token'] || '';
  }

  onSubmit(): void {
    if (!this.token) {
      this.error = 'Token inválido o no encontrado en la URL.';
      return;
    }
    this.error = '';
    this.loading = true;
    this.auth.resetPassword(this.token, this.newPassword).subscribe({
      next: (msg) => {
        this.loading = false;
        this.success = msg || 'Contraseña actualizada correctamente.';
        this.cdRef.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error || 'Error al cambiar la contraseña. El token puede haber expirado.';
        this.cdRef.detectChanges();
      }
    });
  }
}