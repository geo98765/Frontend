import { Component, OnInit, inject, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import * as L from 'leaflet';
import { LugaresTuristicosService } from '../../services/LugaresTuristicosService';

@Component({
  selector: 'app-mapa-lugares',
  imports: [MatButtonModule, MatCardModule, RouterLink],
  templateUrl: './mapa-lugares.html',
  styleUrl: './mapa-lugares.css'
})
export class MapaLugaresComponent implements OnInit, AfterViewInit {
  private lugaresService = inject(LugaresTuristicosService);
  private map!: L.Map;
  lugares: any[] = [];

  ngOnInit(): void {
    this.lugaresService.getMostrarTodos().subscribe(lugares => {
      this.lugares = lugares;
      if (this.map) {
        this.agregarMarcadores();
      }
    });
  }

  ngAfterViewInit(): void {
    this.inicializarMapa();
  }

  private inicializarMapa(): void {
    // Centrar en Xalapa, Veracruz
    this.map = L.map('map').setView([19.5436, -96.9108], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    // Configurar el icono por defecto de Leaflet
    const iconDefault = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });
    L.Marker.prototype.options.icon = iconDefault;

    if (this.lugares.length > 0) {
      this.agregarMarcadores();
    }
  }

  private agregarMarcadores(): void {
    this.lugares.forEach(lugar => {
      const marker = L.marker([Number(lugar.latitud), Number(lugar.longitud)])
        .addTo(this.map);

      const popupContent = `
        <div class="popup-content">
          <h3>${lugar.nombre}</h3>
          ${lugar.imagen ? `<img src="${lugar.imagen}" alt="${lugar.nombre}" style="width: 200px; height: 150px; object-fit: cover; border-radius: 4px; margin: 10px 0;">` : ''}
          <p><strong>Categoría:</strong> ${lugar.categoria}</p>
          <p>${lugar.descripcion}</p>
          ${lugar.precioEntrada ? `<p><strong>Precio:</strong> $${lugar.precioEntrada}</p>` : '<p><strong>Entrada gratuita</strong></p>'}
          ${lugar.direccion ? `<p><strong>Dirección:</strong> ${lugar.direccion}</p>` : ''}
        </div>
      `;

      marker.bindPopup(popupContent, { maxWidth: 300 });
    });
  }
}