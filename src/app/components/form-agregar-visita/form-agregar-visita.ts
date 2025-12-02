import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { VisitasService } from '../../services/VisitasService';
import { LugaresTuristicosService } from '../../services/LugaresTuristicosService';
import { LugarTuristicoDTO } from '../../models/LugarTuristicoDTO';
import { VisitaDTOCrear } from '../../models/VisitaDTO';

@Component({
  selector: 'app-form-agregar-visita',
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
  templateUrl: './form-agregar-visita.html',
  styleUrl: './form-agregar-visita.css'
})
export class FormAgregarVisita {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private visitasService = inject(VisitasService);
  private lugaresService = inject(LugaresTuristicosService);

  lugaresDataSource: LugarTuristicoDTO[] = [];

  constructor() {
    this.lugaresService.getLugares().subscribe(lugares => {
      this.lugaresDataSource = lugares;
    });
  }

  form = this.formBuilder.group({
    idlugar: [0, [Validators.required, Validators.min(1)]],
    fechavisita: ['', Validators.required],
    cantidadvisitantes: [1, [Validators.required, Validators.min(1)]]
  });

  onSubmit(): void {
    if (!this.form.valid) {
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

    const visita: VisitaDTOCrear = {
      idlugar: this.form.value.idlugar!,
      fechavisita: fechaFormateada,
      cantidadvisitantes: this.form.value.cantidadvisitantes!
    };

    this.visitasService.postVisita(visita).subscribe(() => {
      this.router.navigate(['/visitas']);
    });
  }
}