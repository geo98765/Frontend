import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { LugarTuristicoDTO } from '../models/LugarTuristicoDTO';

@Injectable({
  providedIn: 'root'
})
export class LugaresTuristicosService {
  private http = inject(HttpClient);
  private urlLugares = environment.apiURL + "LugaresTuristicos";

  public getLugares(): Observable<LugarTuristicoDTO[]> {
    return this.http.get<LugarTuristicoDTO[]>(this.urlLugares);
  }

  public getLugar(id: number): Observable<LugarTuristicoDTO> {
    return this.http.get<LugarTuristicoDTO>(`${this.urlLugares}/${id}`);
  }

  public getMostrarTodos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.urlLugares}/MostrarTodos`);
  }

  public getPorCategoria(idCategoria: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.urlLugares}/PorCategoria/${idCategoria}`);
  }

  public postLugar(formData: FormData): Observable<any> {
    return this.http.post(this.urlLugares, formData);
  }

  public putLugar(id: number, formData: FormData): Observable<any> {
    return this.http.put(`${this.urlLugares}/${id}`, formData);
  }

  public deleteLugar(id: number): Observable<any> {
    return this.http.delete(`${this.urlLugares}/${id}`);
  }
}