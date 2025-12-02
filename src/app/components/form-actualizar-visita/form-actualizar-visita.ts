import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { LugaresTuristicosService } from '../../services/LugaresTuristicosService';
import { VisitasService } from '../../services/VisitasService';
import { VisitaDTO } from '../../models/VisitaDTO';
import { LugarTuristicoDTO } from '../../models/LugarTuristicoDTO';

@Component({
  selector: 'app-form-actualizar-visita',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSelectModule,
    MatFormFieldModule,
    MatOptionModule,
    MatDatepickerModule,
    MatNativeDateModule,
    RouterLink
  ],
  templateUrl: './form-actualizar-visita.html',
  styleUrl: './form-actualizar-visita.css'
})
export class FormActualizarVisita implements OnInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private visitasService = inject(VisitasService);
  private lugaresService = inject(LugaresTuristicosService);

  visita!: VisitaDTO;
  lugaresDataSource: LugarTuristicoDTO[] = [];
  id!: string;

  form = this.formBuilder.group({
    idlugar: [0, [Validators.required, Validators.min(1)]],
    fechavisita: ['', Validators.required],
    cantidadvisitantes: [1, [Validators.required, Validators.min(1)]]
  });

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    
    this.lugaresService.getLugares().subscribe(lugares => {
      this.lugaresDataSource = lugares;
    });

    if (!this.id) {
      console.error('El ID de la visita no se ha proporcionado.');
      this.router.navigate(['/visitas']);
      return;
    }

    this.visitasService.getVisita(Number(this.id)).subscribe({
      next: (visita) => {
        this.visita = visita;
        this.form.patchValue({
          idlugar: visita.idlugar,
          fechavisita: visita.fechavisita,
          cantidadvisitantes: visita.cantidadvisitantes
        });
      },
      error: (error) => {
        console.error('Error al cargar la visita:', error);
        this.router.navigate(['/visitas']);
      }
    });
  }

  onSubmit(): void {
    if (!this.form.valid) {
      alert('Por favor complete todos los campos requeridos');
      return;
    }

    const fechaSeleccionada = this.form.value.fechavisita;
    let fechaFormateada = '';

    if (fechaSeleccionada && !isNaN(Date.parse(fechaSeleccionada.toString()))) {
      const fecha = new Date(fechaSeleccionada);
      const year = fecha.getFullYear();
      const month = String(fecha.getMonth() + 1).padStart(2, '0');
      const day = String(fecha.getDate()).padStart(2, '0');
      fechaFormateada = `${year}-${month}-${day}`;
    } else {
      fechaFormateada = fechaSeleccionada as string;
    }

    const visitaActualizada = {
      idlugar: this.form.value.idlugar!,
      fechavisita: fechaFormateada,
      cantidadvisitantes: this.form.value.cantidadvisitantes!
    };

    this.visitasService.putVisita(Number(this.id), visitaActualizada).subscribe({
      next: () => {
        this.router.navigate(['/visitas']);
      },
      error: (error) => {
        console.error('Error al actualizar la visita:', error);
        alert('Error al actualizar la visita');
      }
    });
  }
}