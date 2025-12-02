import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CategoriasService } from '../../services/CategoriasService';
import { CategoriaDTOCrear } from '../../models/CategoriaDTO';

@Component({
  selector: 'app-form-agregar-categoria',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    RouterLink
  ],
  templateUrl: './form-agregar-categoria.html',
  styleUrl: './form-agregar-categoria.css'
})
export class FormAgregarCategoria {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private categoriasService = inject(CategoriasService);

  form = this.formBuilder.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    descripcion: ['', Validators.maxLength(300)]
  });

  onSubmit(): void {
    if (!this.form.valid) {
      return;
    }

    const categoria = this.form.value as CategoriaDTOCrear;
    this.categoriasService.postCategoria(categoria).subscribe(() => {
      this.router.navigate(['/categorias']);
    });
  }
}