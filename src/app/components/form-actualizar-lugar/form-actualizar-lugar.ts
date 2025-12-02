import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOptionModule } from '@angular/material/core';
import { LugaresTuristicosService } from '../../services/LugaresTuristicosService';
import { CategoriasService } from '../../services/CategoriasService';
import { LugarTuristicoDTO } from '../../models/LugarTuristicoDTO';
import { CategoriaDTO } from '../../models/CategoriaDTO';

@Component({
  selector: 'app-form-actualizar-lugar',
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
  templateUrl: './form-actualizar-lugar.html',
  styleUrl: './form-actualizar-lugar.css'
})
export class FormActualizarLugar implements OnInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private lugaresService = inject(LugaresTuristicosService);
  private categoriasService = inject(CategoriasService);

  lugar!: LugarTuristicoDTO;
  categoriasDataSource!: CategoriaDTO[];
  archivoSeleccionado: File | null = null;
  id!: string;

  form = this.formBuilder.group({
    nombre: ['', [Validators.required, Validators.maxLength(200)]],
    descripcion: ['', [Validators.required, Validators.maxLength(300)]],
    precioentrada: [0, [Validators.min(0)]],
    direccion: ['', Validators.maxLength(200)],
    latitud: [0, [Validators.required]],
    longitud: [0, [Validators.required]],
    idcategoria: [0, [Validators.required, Validators.min(1)]],
    imagen: ['']
  });

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    
    this.categoriasService.getCategorias().subscribe(categorias => {
      this.categoriasDataSource = categorias;
    });

    if (!this.id) {
      console.error('El ID del lugar no se ha proporcionado.');
      this.router.navigate(['/lugares']);
      return;
    }

    this.lugaresService.getLugar(Number(this.id)).subscribe({
      next: (lugar) => {
        this.lugar = lugar;
        this.form.patchValue(this.lugar);
      },
      error: (error) => {
        console.error('Error al cargar el lugar:', error);
        this.router.navigate(['/lugares']);
      }
    });
  }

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

    const lugarActualizado = this.form.value;
    const formData = new FormData();

    formData.append("nombre", lugarActualizado.nombre!);
    formData.append("descripcion", lugarActualizado.descripcion!);
    formData.append("precioentrada", lugarActualizado.precioentrada!.toString());
    formData.append("direccion", lugarActualizado.direccion || '');
    formData.append("latitud", lugarActualizado.latitud!.toString());
    formData.append("longitud", lugarActualizado.longitud!.toString());
    formData.append("idcategoria", lugarActualizado.idcategoria!.toString());

    if (this.archivoSeleccionado) {
      formData.append("imagen", this.archivoSeleccionado);
    }

    this.lugaresService.putLugar(Number(this.id), formData).subscribe({
      next: () => {
        this.router.navigate(['/lugares']);
      },
      error: (error) => {
        console.error('Error al actualizar el lugar:', error);
        alert('Error al actualizar el lugar');
      }
    });
  }
}