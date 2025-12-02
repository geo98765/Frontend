import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { VisitasService } from '../../services/VisitasService';
import { VisitaDTO } from '../../models/VisitaDTO';

@Component({
  selector: 'app-confirmar-eliminacion-visita',
  imports: [MatButtonModule, MatCardModule, RouterLink],
  templateUrl: './confirmar-eliminacion-visita.html',
  styleUrl: './confirmar-eliminacion-visita.css'
})
export class ConfirmarEliminacionVisita implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private visitasService = inject(VisitasService);
  
  visita!: VisitaDTO;
  id!: string;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    
    if (!this.id) {
      this.router.navigate(['/visitas']);
      return;
    }

    this.visitasService.getVisita(Number(this.id)).subscribe({
      next: (visita) => {
        this.visita = visita;
      },
      error: (error) => {
        console.error('Error al cargar la visita:', error);
        this.router.navigate(['/visitas']);
      }
    });
  }

  eliminar(): void {
    this.visitasService.deleteVisita(Number(this.id)).subscribe({
      next: () => {
        this.router.navigate(['/visitas']);
      },
      error: (error) => {
        console.error('Error al eliminar la visita:', error);
        alert('Error al eliminar la visita');
      }
    });
  }
}