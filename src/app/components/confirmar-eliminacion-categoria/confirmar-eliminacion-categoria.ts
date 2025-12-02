import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CategoriasService } from '../../services/CategoriasService';
import { CategoriaDTO } from '../../models/CategoriaDTO';

@Component({
  selector: 'app-confirmar-eliminacion-categoria',
  imports: [MatButtonModule, MatCardModule, RouterLink],
  templateUrl: './confirmar-eliminacion-categoria.html',
  styleUrl: './confirmar-eliminacion-categoria.css'
})
export class ConfirmarEliminacionCategoria implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private categoriasService = inject(CategoriasService);
  
  categoria!: CategoriaDTO;
  id!: string;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    
    if (!this.id) {
      this.router.navigate(['/categorias']);
      return;
    }

    this.categoriasService.getCategoria(Number(this.id)).subscribe({
      next: (categoria) => {
        this.categoria = categoria;
      },
      error: (error) => {
        console.error('Error al cargar la categoría:', error);
        this.router.navigate(['/categorias']);
      }
    });
  }

  eliminar(): void {
    this.categoriasService.deleteCategoria(Number(this.id)).subscribe({
      next: () => {
        this.router.navigate(['/categorias']);
      },
      error: (error) => {
        console.error('Error al eliminar la categoría:', error);
        alert('Error al eliminar la categoría');
      }
    });
  }
}