export interface OpinionDTO {
    idopinion: number;
    idlugar: number;
    idusuario: number;
    comentario?: string;
    valoracion: number;
    fechaopinion: Date;
}

export interface OpinionDTOCrear {
    idlugar: number;
    idusuario: number;
    comentario?: string;
    valoracion: number;
}