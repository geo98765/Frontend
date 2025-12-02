import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { CategoriasService } from '../../services/CategoriasService';
import { CategoriaDTO } from '../../models/CategoriaDTO';

@Component({
  selector: 'app-form-actualizar-categoria',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    RouterLink
  ],
  templateUrl: './form-actualizar-categoria.html',
  styleUrl: './form-actualizar-categoria.css'
})
export class FormActualizarCategoria implements OnInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);  // Inyectar ActivatedRoute
  private categoriasService = inject(CategoriasService);
  
  categoria!: CategoriaDTO;
  id!: string;

  form = this.formBuilder.group({
    idcategoria: [0],
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    descripcion: ['', Validators.maxLength(300)]
  });

  ngOnInit(): void {
    // Obtener el ID desde los parámetros de la ruta
    this.id = this.route.snapshot.paramMap.get('id')!;
    
    if (!this.id) {
      console.error('El ID de la categoría no se ha proporcionado.');
      this.router.navigate(['/categorias']);
      return;
    }

    this.categoriasService.getCategoria(Number(this.id)).subscribe({
      next: (categoria) => {
        this.categoria = categoria;
        this.form.patchValue(this.categoria);
      },
      error: (error) => {
        console.error('Error al cargar la categoría:', error);
        this.router.navigate(['/categorias']);
      }
    });
  }

  onSubmit(): void {
    if (!this.form.valid) {
      alert('Por favor complete todos los campos requeridos');
      return;
    }

    const categoria = this.form.value as CategoriaDTO;
    this.categoriasService.putCategoria(Number(this.id), categoria).subscribe({
      next: () => {
        this.router.navigate(['/categorias']);
      },
      error: (error) => {
        console.error('Error al actualizar la categoría:', error);
        alert('Error al actualizar la categoría');
      }
    });
  }
}