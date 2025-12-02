import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { MatAnchor, MatButton } from "@angular/material/button";
import { VisitasService } from '../../services/VisitasService';
import { VisitaDTO } from '../../models/VisitaDTO';

@Component({
  selector: 'app-list-visitas',
  imports: [MatTableModule, RouterLink, MatAnchor, MatButton],
  templateUrl: './list-visitas.html',
  styleUrl: './list-visitas.css'
})
export class ListVisitas {
  visitasService = inject(VisitasService);
  displayedColumns: string[] = ['idvisita', 'idlugar', 'fechavisita', 'cantidadvisitantes', 'acciones'];
  visitasDataSource: VisitaDTO[] = [];

  constructor() {
    this.actualizar();
  }

  actualizar() {
    this.visitasService.getVisitas().subscribe(visitas => {
      this.visitasDataSource = visitas;
    });
  }
}