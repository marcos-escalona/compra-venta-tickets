import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../servicios/api-usuarios';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  pwd = '';
  showPwd = false;
  loading = false;
  error = '';
  success = '';

  constructor(private auth: AuthService, private router: Router, private cdRef: ChangeDetectorRef) {}

  onSubmit(): void {
    this.error = '';
    this.success = '';
    this.loading = true;

    this.auth.login(this.email, this.pwd).subscribe({
      next: () => {
        this.loading = false;
        const state = window.history.state;

        if (state && state.redirectTo) {
          this.router.navigate([state.redirectTo], { 
            state: state.carritoState 
          });
        } else {
          this.router.navigate(['/entradas']);
        }
        
        this.cdRef.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 401) {
          if (err.error?.includes('confirmed')) {
            this.error = 'Cuenta no confirmada. Revisa tu correo.';
          } else {
            this.error = 'Email o contraseña incorrectos.';
          }
        } else {
          this.error = 'Error al conectar con el servidor.';
        }
        this.cdRef.detectChanges();
      }
    });
  }
}
