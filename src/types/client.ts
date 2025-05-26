export interface Client {
  id_persona: number;
  documento: string;
  nombre: string;
  apellido: string;
  email?: string;
  telefono?: string;
  tipo_cliente?: string;
  fecha_nacimiento?: string;
  descuento_personalizado?: number;
  id_tipo_cliente: number;
  observaciones_personalizadas?: string;
}

export interface Empleado {
  id_persona: number;
  nombre: string;
  apellido: string;
}

export interface TipoCliente {
  id_tipo_cliente: number;
  nombre: string;
  descuento_porcentaje: number;
}
