export interface Empleado {
  id_persona: number;
  nombre: string;
  apellido: string;
  documento: string;
  email?: string;
  telefono?: string;
  fecha_nacimiento?: string;
  cargo?: string;
  id_cargo?: number;
  departamento?: string;
  salario?: number;
  horario?: string;
}

export interface Cargo {
  id_cargo: number;
  nombre: string;
  descripcion?: string;
}
