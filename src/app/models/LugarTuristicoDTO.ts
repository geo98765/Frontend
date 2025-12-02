export interface LugarTuristicoDTO {
    idlugar: number;
    nombre: string;
    descripcion: string;
    precioentrada?: number;
    direccion?: string;
    latitud: number;
    longitud: number;
    imagen?: string;
    idcategoria: number;
}

export interface LugarTuristicoDTOCrear {
    nombre: string;
    descripcion: string;
    precioentrada?: number;
    direccion?: string;
    latitud: number;
    longitud: number;
    imagen?: File;
    idcategoria: number;
}