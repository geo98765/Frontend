import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOptionModule } from '@angular/material/core';
import { OpinionesService } from '../../services/OpinionesService';
import { LugaresTuristicosService } from '../../services/LugaresTuristicosService';
import { UsuariosService } from '../../services/UsuariosService';
import { OpinionDTO } from '../../models/OpinionDTO';
import { LugarTuristicoDTO } from '../../models/LugarTuristicoDTO';
import { UsuarioDTO } from '../../models/UsuarioDTO';

@Component({
  selector: 'app-form-actualizar-opinion',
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
  templateUrl: './form-actualizar-opinion.html',
  styleUrl: './form-actualizar-opinion.css'
})
export class FormActualizarOpinion implements OnInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private opinionesService = inject(OpinionesService);
  private lugaresService = inject(LugaresTuristicosService);
  private usuariosService = inject(UsuariosService);

  opinion!: OpinionDTO;
  lugaresDataSource: LugarTuristicoDTO[] = [];
  usuariosDataSource: UsuarioDTO[] = [];
  id!: string;

  form = this.formBuilder.group({
    idlugar: [0, [Validators.required, Validators.min(1)]],
    idusuario: [0, [Validators.required, Validators.min(1)]],
    comentario: ['', Validators.maxLength(500)],
    valoracion: [5, [Validators.required, Validators.min(1), Validators.max(5)]]
  });

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    
    this.lugaresService.getLugares().subscribe(lugares => {
      this.lugaresDataSource = lugares;
    });
    
    this.usuariosService.getUsuarios().subscribe(usuarios => {
      this.usuariosDataSource = usuarios;
    });

    if (!this.id) {
      console.error('El ID de la opinión no se ha proporcionado.');
      this.router.navigate(['/opiniones']);
      return;
    }

    this.opinionesService.getOpinion(Number(this.id)).subscribe({
      next: (opinion) => {
        this.opinion = opinion;
        this.form.patchValue(this.opinion);
      },
      error: (error) => {
        console.error('Error al cargar la opinión:', error);
        this.router.navigate(['/opiniones']);
      }
    });
  }

  onSubmit(): void {
    if (!this.form.valid) {
      alert('Por favor complete todos los campos requeridos');
      return;
    }

    const opinion = this.form.value;
    const opinionActualizada = {
      idlugar: opinion.idlugar!,
      idusuario: opinion.idusuario!,
      comentario: opinion.comentario!,
      valoracion: opinion.valoracion!
    };

    this.opinionesService.putOpinion(Number(this.id), opinionActualizada).subscribe({
      next: () => {
        this.router.navigate(['/opiniones']);
      },
      error: (error) => {
        console.error('Error al actualizar la opinión:', error);
        alert('Error al actualizar la opinión');
      }
    });
  }
}