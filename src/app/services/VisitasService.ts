import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { VisitaDTO, VisitaDTOCrear } from '../models/VisitaDTO';

@Injectable({
  providedIn: 'root'
})
export class VisitasService {
  private http = inject(HttpClient);
  private urlVisitas = environment.apiURL + "Visitas";

  public getVisitas(): Observable<VisitaDTO[]> {
    return this.http.get<VisitaDTO[]>(this.urlVisitas);
  }

  public getVisita(id: number): Observable<VisitaDTO> {
    return this.http.get<VisitaDTO>(`${this.urlVisitas}/${id}`);
  }

  public getPorLugar(idLugar: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.urlVisitas}/PorLugar/${idLugar}`);
  }

  public getTotalVisitantes(idLugar: number): Observable<any> {
    return this.http.get<any>(`${this.urlVisitas}/TotalVisitantes/${idLugar}`);
  }

  public postVisita(visita: VisitaDTOCrear): Observable<any> {
    return this.http.post(this.urlVisitas, visita);
  }

  public putVisita(id: number, visita: VisitaDTOCrear): Observable<any> {
    return this.http.put(`${this.urlVisitas}/${id}`, visita);
  }

  public deleteVisita(id: number): Observable<any> {
    return this.http.delete(`${this.urlVisitas}/${id}`);
  }
}