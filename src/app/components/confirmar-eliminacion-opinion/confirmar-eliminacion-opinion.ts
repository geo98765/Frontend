import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { OpinionesService } from '../../services/OpinionesService';
import { OpinionDTO } from '../../models/OpinionDTO';

@Component({
  selector: 'app-confirmar-eliminacion-opinion',
  imports: [MatButtonModule, MatCardModule, RouterLink],
  templateUrl: './confirmar-eliminacion-opinion.html',
  styleUrl: './confirmar-eliminacion-opinion.css'
})
export class ConfirmarEliminacionOpinion implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private opinionesService = inject(OpinionesService);
  
  opinion!: OpinionDTO;
  id!: string;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    
    if (!this.id) {
      this.router.navigate(['/opiniones']);
      return;
    }

    this.opinionesService.getOpinion(Number(this.id)).subscribe({
      next: (opinion) => {
        this.opinion = opinion;
      },
      error: (error) => {
        console.error('Error al cargar la opinión:', error);
        this.router.navigate(['/opiniones']);
      }
    });
  }

  eliminar(): void {
    this.opinionesService.deleteOpinion(Number(this.id)).subscribe({
      next: () => {
        this.router.navigate(['/opiniones']);
      },
      error: (error) => {
        console.error('Error al eliminar la opinión:', error);
        alert('Error al eliminar la opinión');
      }
    });
  }
}