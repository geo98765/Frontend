import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { MatAnchor, MatButton } from "@angular/material/button";
import { LugaresTuristicosService } from '../../services/LugaresTuristicosService';

@Component({
  selector: 'app-list-lugares',
  imports: [MatTableModule, RouterLink, MatAnchor, MatButton],
  templateUrl: './list-lugares.html',
  styleUrl: './list-lugares.css'
})
export class ListLugares {
  lugaresService = inject(LugaresTuristicosService);
  displayedColumns: string[] = ['imagen', 'nombre', 'descripcion', 'categoria', 'precioEntrada', 'acciones'];
  lugaresDataSource: any[] = [];

  constructor() {
    this.actualizar();
  }

  actualizar() {
    this.lugaresService.getMostrarTodos().subscribe(lugares => {
      this.lugaresDataSource = lugares;
    });
  }
}