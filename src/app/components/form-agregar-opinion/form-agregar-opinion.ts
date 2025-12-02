import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOptionModule } from '@angular/material/core';
import { OpinionesService } from '../../services/OpinionesService';
import { UsuariosService } from '../../services/UsuariosService';
import { LugaresTuristicosService } from '../../services/LugaresTuristicosService';
import { LugarTuristicoDTO } from '../../models/LugarTuristicoDTO';
import { UsuarioDTO } from '../../models/UsuarioDTO';
import { OpinionDTOCrear } from '../../models/OpinionDTO';

@Component({
  selector: 'app-form-agregar-opinion',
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
  templateUrl: './form-agregar-opinion.html',
  styleUrl: './form-agregar-opinion.css'
})
export class FormAgregarOpinion {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private opinionesService = inject(OpinionesService);
  private lugaresService = inject(LugaresTuristicosService);
  private usuariosService = inject(UsuariosService);

  lugaresDataSource: LugarTuristicoDTO[] = [];
  usuariosDataSource: UsuarioDTO[] = [];

  constructor() {
    this.lugaresService.getLugares().subscribe(lugares => {
      this.lugaresDataSource = lugares;
    });
    this.usuariosService.getUsuarios().subscribe(usuarios => {
      this.usuariosDataSource = usuarios;
    });
  }

  form = this.formBuilder.group({
    idlugar: [0, [Validators.required, Validators.min(1)]],
    idusuario: [0, [Validators.required, Validators.min(1)]],
    comentario: ['', Validators.maxLength(500)],
    valoracion: [5, [Validators.required, Validators.min(1), Validators.max(5)]]
  });

  onSubmit(): void {
    if (!this.form.valid) {
      return;
    }

    const opinion = this.form.value as OpinionDTOCrear;
    this.opinionesService.postOpinion(opinion).subscribe(() => {
      this.router.navigate(['/opiniones']);
    });
  }
}