import { Routes } from '@angular/router';
import { ListCategorias } from './components/list-categorias/list-categorias';
import { FormAgregarCategoria } from './components/form-agregar-categoria/form-agregar-categoria';
import { FormActualizarCategoria } from './components/form-actualizar-categoria/form-actualizar-categoria';
import { ConfirmarEliminacionCategoria } from './components/confirmar-eliminacion-categoria/confirmar-eliminacion-categoria';
import { ListLugares } from './components/list-lugares/list-lugares';
import { FormAgregarLugar } from './components/form-agregar-lugar/form-agregar-lugar';
import { FormActualizarLugar } from './components/form-actualizar-lugar/form-actualizar-lugar';
import { ConfirmarEliminacionLugar } from './components/confirmar-eliminacion-lugar/confirmar-eliminacion-lugar';
import { ListUsuarios } from './components/list-usuarios/list-usuarios';
import { FormAgregarUsuario } from './components/form-agregar-usuario/form-agregar-usuario';
import { FormActualizarUsuario } from './components/form-actualizar-usuario/form-actualizar-usuario';
import { ConfirmarEliminacionUsuario } from './components/confirmar-eliminacion-usuario/confirmar-eliminacion-usuario';
import { ListOpiniones } from './components/list-opiniones/list-opiniones';
import { FormAgregarOpinion } from './components/form-agregar-opinion/form-agregar-opinion';
import { FormActualizarOpinion } from './components/form-actualizar-opinion/form-actualizar-opinion';
import { ConfirmarEliminacionOpinion } from './components/confirmar-eliminacion-opinion/confirmar-eliminacion-opinion';
import { ListVisitas } from './components/list-visitas/list-visitas';
import { FormAgregarVisita } from './components/form-agregar-visita/form-agregar-visita';
import { FormActualizarVisita } from './components/form-actualizar-visita/form-actualizar-visita';
import { ConfirmarEliminacionVisita } from './components/confirmar-eliminacion-visita/confirmar-eliminacion-visita';
import { MapaLugaresComponent } from './components/mapa-lugares/mapa-lugares';
import { Home } from './components/home/home';


export const routes: Routes = [
  { path: '', component: Home },
  
  // Rutas de Categorías
  { path: 'categorias', component: ListCategorias },
  { path: 'categorias/crear', component: FormAgregarCategoria },
  { path: 'categorias/actualizar/:id', component: FormActualizarCategoria },
  { path: 'categorias/eliminar/:id', component: ConfirmarEliminacionCategoria },
  
  // Rutas de Lugares Turísticos
  { path: 'lugares', component: ListLugares },
  { path: 'lugares/crear', component: FormAgregarLugar },
  { path: 'lugares/actualizar/:id', component: FormActualizarLugar },
  { path: 'lugares/eliminar/:id', component: ConfirmarEliminacionLugar },
  
  // Rutas de Usuarios
  { path: 'usuarios', component: ListUsuarios },
  { path: 'usuarios/crear', component: FormAgregarUsuario },
  { path: 'usuarios/actualizar/:id', component: FormActualizarUsuario },
  { path: 'usuarios/eliminar/:id', component: ConfirmarEliminacionUsuario },
  
  // Rutas de Opiniones
  { path: 'opiniones', component: ListOpiniones },
  { path: 'opiniones/crear', component: FormAgregarOpinion },
  { path: 'opiniones/actualizar/:id', component: FormActualizarOpinion },
  { path: 'opiniones/eliminar/:id', component: ConfirmarEliminacionOpinion },
  
  // Rutas de Visitas
  { path: 'visitas', component: ListVisitas },
  { path: 'visitas/crear', component: FormAgregarVisita },
  { path: 'visitas/actualizar/:id', component: FormActualizarVisita },
  { path: 'visitas/eliminar/:id', component: ConfirmarEliminacionVisita },
  
  // Mapa
  { path: 'mapa', component: MapaLugaresComponent },
  
  // Ruta por defecto
  { path: '**', redirectTo: '' }
];