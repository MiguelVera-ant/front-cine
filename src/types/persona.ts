export interface Persona {
  id_persona?: number;
  nombre: string;
  apellido: string;
  documento: string;
  email?: string;
  telefono?: string;
  fecha_nacimiento?: string;
}
export interface Client extends Persona {
  id_tipo_cliente: number;
  descuento_personalizado?: number;
  observaciones_personalizadas?: string;
}
export interface Empleado extends Persona {
  id_tipo_empleado: number;
  fecha_ingreso: string;
  id_cargo: number;
  departamento: number;
  horario: string;
  salario: number;
}
export interface TipoCliente {
  id_tipo_cliente: number;
  nombre: string;
  descripcion?: string;
}
export interface Cargo {
  id_cargo: number;
  nombre: string;
  descripcion?: string;
}
