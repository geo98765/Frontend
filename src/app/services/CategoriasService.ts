import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { CategoriaDTO, CategoriaDTOCrear } from '../models/CategoriaDTO';

@Injectable({
  providedIn: 'root'
})
export class CategoriasService {
  private http = inject(HttpClient);
  private urlCategorias = environment.apiURL + "Categorias";

  public getCategorias(): Observable<CategoriaDTO[]> {
    return this.http.get<CategoriaDTO[]>(this.urlCategorias);
  }

  public getCategoria(id: number): Observable<CategoriaDTO> {
    return this.http.get<CategoriaDTO>(`${this.urlCategorias}/${id}`);
  }

  public getMostrarConLugares(): Observable<any[]> {
    return this.http.get<any[]>(`${this.urlCategorias}/MostrarConLugares`);
  }

  public postCategoria(categoria: CategoriaDTOCrear): Observable<any> {
    return this.http.post(this.urlCategorias, categoria);
  }

  public putCategoria(id: number, categoria: CategoriaDTO): Observable<any> {
    return this.http.put(`${this.urlCategorias}/${id}`, categoria);
  }

  public deleteCategoria(id: number): Observable<any> {
    return this.http.delete(`${this.urlCategorias}/${id}`);
  }
}