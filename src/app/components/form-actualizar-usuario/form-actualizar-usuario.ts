import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { UsuariosService } from '../../services/UsuariosService';
import { UsuarioDTO } from '../../models/UsuarioDTO';

@Component({
  selector: 'app-form-actualizar-usuario',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    RouterLink
  ],
  templateUrl: './form-actualizar-usuario.html',
  styleUrl: './form-actualizar-usuario.css'
})
export class FormActualizarUsuario implements OnInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private usuariosService = inject(UsuariosService);
  
  usuario!: UsuarioDTO;
  id!: string;

  form = this.formBuilder.group({
    idusuario: [0],
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]]
  });

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    
    if (!this.id) {
      console.error('El ID del usuario no se ha proporcionado.');
      this.router.navigate(['/usuarios']);
      return;
    }

    this.usuariosService.getUsuario(Number(this.id)).subscribe({
      next: (usuario) => {
        this.usuario = usuario;
        this.form.patchValue(this.usuario);
      },
      error: (error) => {
        console.error('Error al cargar el usuario:', error);
        this.router.navigate(['/usuarios']);
      }
    });
  }

  onSubmit(): void {
    if (!this.form.valid) {
      alert('Por favor complete todos los campos requeridos');
      return;
    }

    const usuario = this.form.value as UsuarioDTO;
    this.usuariosService.putUsuario(Number(this.id), usuario).subscribe({
      next: () => {
        this.router.navigate(['/usuarios']);
      },
      error: (error) => {
        console.error('Error al actualizar el usuario:', error);
        alert('Error al actualizar el usuario');
      }
    });
  }
}