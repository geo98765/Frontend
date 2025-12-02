import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOptionModule } from '@angular/material/core';
import { LugaresTuristicosService } from '../../services/LugaresTuristicosService';
import { CategoriasService } from '../../services/CategoriasService';
import { CategoriaDTO } from '../../models/CategoriaDTO';

@Component({
  selector: 'app-form-agregar-lugar',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSelectModule,
    MatFormFieldModule,
    MatOptionModule,
    RouterLink
  ],
  templateUrl: './form-agregar-lugar.html',
  styleUrl: './form-agregar-lugar.css'
})
export class FormAgregarLugar {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private lugaresService = inject(LugaresTuristicosService);
  private categoriasService = inject(CategoriasService);

  categoriasDataSource!: CategoriaDTO[];
  archivoSeleccionado: File | null = null;

  constructor() {
    this.categoriasService.getCategorias().subscribe(categorias => {
      this.categoriasDataSource = categorias;
    });
  }

  form = this.formBuilder.group({
    nombre: ['', [Validators.required, Validators.maxLength(200)]],
    descripcion: ['', [Validators.required, Validators.maxLength(300)]],
    precioentrada: [0, [Validators.min(0)]],
    direccion: ['', Validators.maxLength(200)],
    latitud: [0, [Validators.required]],
    longitud: [0, [Validators.required]],
    idcategoria: [0, [Validators.required, Validators.min(1)]]
  });

  seleccionarArchivo(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.archivoSeleccionado = input.files[0];
    }
  }

  onSubmit(): void {
    if (!this.form.valid) {
      alert("Por favor complete todos los campos requeridos");
      return;
    }

    const lugar = this.form.value;
    const formData = new FormData();

    formData.append("nombre", lugar.nombre!);
    formData.append("descripcion", lugar.descripcion!);
    formData.append("precioentrada", lugar.precioentrada!.toString());
    formData.append("direccion", lugar.direccion || '');
    formData.append("latitud", lugar.latitud!.toString());
    formData.append("longitud", lugar.longitud!.toString());
    formData.append("idcategoria", lugar.idcategoria!.toString());

    if (this.archivoSeleccionado) {
      formData.append("imagen", this.archivoSeleccionado);
    }

    this.lugaresService.postLugar(formData).subscribe(() => {
      this.router.navigate(['/lugares']);
    });
  }
}