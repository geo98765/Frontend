import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { LugaresTuristicosService } from '../../services/LugaresTuristicosService';
import { LugarTuristicoDTO } from '../../models/LugarTuristicoDTO';

@Component({
  selector: 'app-confirmar-eliminacion-lugar',
  imports: [MatButtonModule, MatCardModule, RouterLink],
  templateUrl: './confirmar-eliminacion-lugar.html',
  styleUrl: './confirmar-eliminacion-lugar.css'
})
export class ConfirmarEliminacionLugar implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private lugaresService = inject(LugaresTuristicosService);
  
  lugar!: LugarTuristicoDTO;
  id!: string;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    
    if (!this.id) {
      this.router.navigate(['/lugares']);
      return;
    }

    this.lugaresService.getLugar(Number(this.id)).subscribe({
      next: (lugar) => {
        this.lugar = lugar;
      },
      error: (error) => {
        console.error('Error al cargar el lugar:', error);
        this.router.navigate(['/lugares']);
      }
    });
  }

  eliminar(): void {
    this.lugaresService.deleteLugar(Number(this.id)).subscribe({
      next: () => {
        this.router.navigate(['/lugares']);
      },
      error: (error) => {
        console.error('Error al eliminar el lugar:', error);
        alert('Error al eliminar el lugar');
      }
    });
  }
}