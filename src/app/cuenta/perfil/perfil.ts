import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../servicios/api-usuarios';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class PerfilComponent implements OnInit {
  confirmCancel = false;
  loading = false;
  error = '';
  success = '';

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/cuenta/login']);
    }
  }

  onLogout(): void {
    this.auth.logout();
    this.router.navigate(['/cuenta/login']);
  }

  onCancelAccount(): void {
    this.loading = true;
    this.auth.cancelAccount().subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Cuenta eliminada correctamente. Redirigiendo...';
        setTimeout(() => this.router.navigate(['/cuenta/login']), 2000);
      },
      error: () => {
        this.loading = false;
        this.error = 'Error al cancelar la cuenta.';
      }
    });
  }
}
