import { Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { MatAnchor, MatButton } from "@angular/material/button";
import { CategoriasService } from '../../services/CategoriasService';

@Component({
  selector: 'app-list-categorias',
  imports: [MatTableModule, RouterLink, MatAnchor, MatButton],
  templateUrl: './list-categorias.html',
  styleUrl: './list-categorias.css'
})
export class ListCategorias {
  categoriasService = inject(CategoriasService);
  displayedColumns: string[] = ['idcategoria', 'nombre', 'descripcion', 'cantidadLugares', 'acciones'];
  categoriasDataSource: any[] = [];

  constructor() {
    this.actualizar();
  }

  actualizar() {
    this.categoriasService.getMostrarConLugares().subscribe(categorias => {
      this.categoriasDataSource = categorias;
    });
  }
}