import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { UsuariosService } from '../../services/UsuariosService';
import { UsuarioDTO } from '../../models/UsuarioDTO';

@Component({
  selector: 'app-confirmar-eliminacion-usuario',
  imports: [MatButtonModule, MatCardModule, RouterLink],
  templateUrl: './confirmar-eliminacion-usuario.html',
  styleUrl: './confirmar-eliminacion-usuario.css'
})
export class ConfirmarEliminacionUsuario implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private usuariosService = inject(UsuariosService);
  
  usuario!: UsuarioDTO;
  id!: string;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    
    if (!this.id) {
      this.router.navigate(['/usuarios']);
      return;
    }

    this.usuariosService.getUsuario(Number(this.id)).subscribe({
      next: (usuario) => {
        this.usuario = usuario;
      },
      error: (error) => {
        console.error('Error al cargar el usuario:', error);
        this.router.navigate(['/usuarios']);
      }
    });
  }

  eliminar(): void {
    this.usuariosService.deleteUsuario(Number(this.id)).subscribe({
      next: () => {
        this.router.navigate(['/usuarios']);
      },
      error: (error) => {
        console.error('Error al eliminar el usuario:', error);
        alert('Error al eliminar el usuario');
      }
    });
  }
}