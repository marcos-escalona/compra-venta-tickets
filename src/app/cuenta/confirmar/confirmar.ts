import { Component, OnInit, ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../servicios/api-usuarios';

@Component({
  selector: 'app-confirmar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './confirmar.html',
  styleUrl: './confirmar.css'
})
export class ConfirmarComponent implements OnInit {
  state?: 'ok' | 'error';
  message = '';

  private peticionEnviada = false;
  constructor(private auth: AuthService, private route: ActivatedRoute, private cdRef: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const token = params['token'];
      if (!token) {
        this.state = 'error';
        this.message = 'No se encontró el token de confirmación en la URL.';
        return;
      }

      if (this.peticionEnviada) {
        return;
      }
      this.peticionEnviada = true;

      this.auth.confirmAccount(token).subscribe({
        next: (msg) => {
          this.state = 'ok';
          this.message = msg || 'Tu cuenta ha sido activada. Ya puedes iniciar sesión.';
          this.cdRef.detectChanges();
        },
        error: (err) => {
          if (err.status === 409) {
            this.state = 'ok'; 
            this.message = 'Tu cuenta ya estaba confirmada. ¡Puedes iniciar sesión!';
          } else {
            this.state = 'error';
            this.message = 'El token no es válido o ha expirado.';
          }
          this.cdRef.detectChanges();
        }
      });
    });
  }
}
