import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { UsuarioDTO, UsuarioDTOCrear } from '../models/UsuarioDTO';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private http = inject(HttpClient);
  private urlUsuarios = environment.apiURL + "Usuarios";

  public getUsuarios(): Observable<UsuarioDTO[]> {
    return this.http.get<UsuarioDTO[]>(this.urlUsuarios);
  }

  public getUsuario(id: number): Observable<UsuarioDTO> {
    return this.http.get<UsuarioDTO>(`${this.urlUsuarios}/${id}`);
  }

  public getUsuarioPorEmail(email: string): Observable<UsuarioDTO> {
    return this.http.get<UsuarioDTO>(`${this.urlUsuarios}/Buscar/${email}`);
  }

  public postUsuario(usuario: UsuarioDTOCrear): Observable<any> {
    return this.http.post(this.urlUsuarios, usuario);
  }

  public putUsuario(id: number, usuario: UsuarioDTO): Observable<any> {
    return this.http.put(`${this.urlUsuarios}/${id}`, usuario);
  }

  public deleteUsuario(id: number): Observable<any> {
    return this.http.delete(`${this.urlUsuarios}/${id}`);
  }
}