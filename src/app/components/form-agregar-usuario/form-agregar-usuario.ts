import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { UsuariosService } from '../../services/UsuariosService';
import { UsuarioDTOCrear } from '../../models/UsuarioDTO';

@Component({
  selector: 'app-form-agregar-usuario',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    RouterLink
  ],
  templateUrl: './form-agregar-usuario.html',
  styleUrl: './form-agregar-usuario.css'
})
export class FormAgregarUsuario {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private usuariosService = inject(UsuariosService);

  form = this.formBuilder.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]]
  });

  onSubmit(): void {
    if (!this.form.valid) {
      return;
    }

    const usuario = this.form.value as UsuarioDTOCrear;
    this.usuariosService.postUsuario(usuario).subscribe(() => {
      this.router.navigate(['/usuarios']);
    });
  }
}