import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { OpinionDTO, OpinionDTOCrear } from '../models/OpinionDTO';

@Injectable({
  providedIn: 'root'
})
export class OpinionesService {
  private http = inject(HttpClient);
  private urlOpiniones = environment.apiURL + "Opiniones";

  public getOpiniones(): Observable<OpinionDTO[]> {
    return this.http.get<OpinionDTO[]>(this.urlOpiniones);
  }

  public getOpinion(id: number): Observable<OpinionDTO> {
    return this.http.get<OpinionDTO>(`${this.urlOpiniones}/${id}`);
  }

  public getPorLugar(idLugar: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.urlOpiniones}/PorLugar/${idLugar}`);
  }

  public getPromedioValoracion(idLugar: number): Observable<any> {
    return this.http.get<any>(`${this.urlOpiniones}/PromedioValoracion/${idLugar}`);
  }

  public postOpinion(opinion: OpinionDTOCrear): Observable<any> {
    return this.http.post(this.urlOpiniones, opinion);
  }

  public putOpinion(id: number, opinion: OpinionDTOCrear): Observable<any> {
    return this.http.put(`${this.urlOpiniones}/${id}`, opinion);
  }

  public deleteOpinion(id: number): Observable<any> {
    return this.http.delete(`${this.urlOpiniones}/${id}`);
  }
}