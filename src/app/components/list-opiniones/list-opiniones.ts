import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { MatAnchor, MatButton } from "@angular/material/button";
import { DatePipe } from '@angular/common';
import { OpinionesService } from '../../services/OpinionesService';

@Component({
  selector: 'app-list-opiniones',
  imports: [MatTableModule, RouterLink, MatAnchor, MatButton, DatePipe],
  templateUrl: './list-opiniones.html',
  styleUrl: './list-opiniones.css'
})
export class ListOpiniones {
  opinionesService = inject(OpinionesService);
  displayedColumns: string[] = ['lugar', 'usuario', 'comentario', 'valoracion', 'fechaOpinion', 'acciones'];
  opinionesDataSource: any[] = [];

  constructor() {
    this.actualizar();
  }

  actualizar() {
    this.opinionesService.getOpiniones().subscribe(opiniones => {
      this.opinionesDataSource = opiniones;
    });
  }
}