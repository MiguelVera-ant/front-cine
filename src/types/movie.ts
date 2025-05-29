export interface Showtime extends Funciones {
  fecha_hora: string;
  sala: string;
  seats?: Seat[][];
}

export interface Seat {
  id_asiento: number;
  fila: string;
  numero: string;
  tipo: string;
  ocupado: boolean;
  selected: boolean;
  available?: boolean;
}

export interface Movie {
  id_pelicula: number;
  titulo: string;
  clasificacion?: string;
  duracion_minutos: number;
  fecha_estreno?: string;
  sinopsis?: string;
  director?: string;
  activa?: number;
  imagen?: string;
  showtimes?: Showtime[];
}

export interface Funciones {
  id_funcion: number;
  id_pelicula: number;
  fecha_hora: string;
  sala: string;
  formato: string;
  idioma: string;
}
