export interface CategoriaDTO {
    idcategoria: number;
    nombre: string;
    descripcion?: string;
}

export interface CategoriaDTOCrear {
    nombre: string;
    descripcion?: string;
}