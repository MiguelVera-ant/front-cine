import axios from "axios";
import { Movie, Funciones, Seat } from "../types/movie";
import { Snack } from "../types/snack";
import { Client, TipoCliente } from "@/types/client";
import { Empleado, Cargo } from "@/types/empleado";
import { Persona } from "@/types/persona";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface topSnacksType {
  nombre: string;
  total_vendidos: number;
}

export interface topClientesType {
  nombre: string;
  apellido?: string;
  total_gastado: number;
}

// INFORMES

export async function topSnacks(): Promise<topSnacksType[]> {
  try {
    const response = await axios.get(`${API_URL}/snacks_top`);
    return response.data.map((snack: any) => ({
      nombre: snack.nombre,
      total_vendidos: snack.total_vendidos,
    }));
  } catch (error) {
    console.error("Error al obtener snacks:", error);
    return [];
  }
}

export async function topClients(): Promise<topClientesType[]> {
  try {
    const response = await axios.get(`${API_URL}/clientes_top`);
    return response.data.map((client: any) => ({
      nombre: client.nombre,
      apellido: client.apellido,
      total_gastado: client.total_gastado,
    }));
  } catch (error) {
    console.error("Error al obtener clientes:", error);
    return [];
  }
}

//

export async function fetchMovies(): Promise<Movie[]> {
  try {
    const response = await axios.get(`${API_URL}/peliculas_funciones_activas`);
    return response.data.map((movie: any) => ({
      ...movie,
      imagen: "https://via.placeholder.com/300x450?text=Sin+Imagen",
    }));
  } catch (error) {
    console.error("Error al obtener películas:", error);
    return [];
  }
}

export async function fetchNews(): Promise<Movie[]> {
  try {
    const response = await axios.get(`${API_URL}/proximos_estrenos`);
    return response.data.map((movie: any) => ({
      ...movie,
      imagen: "https://via.placeholder.com/300x450?text=Sin+Imagen",
    }));
  } catch (error) {
    console.error("Error al obtener películas:", error);
    return [];
  }
}

export async function fetchClientes(): Promise<Client[]> {
  try {
    const response = await axios.get(`${API_URL}/clientes`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener clientes:", error);
    return [];
  }
}

export async function fetchEmpleados(): Promise<Empleado[]> {
  try {
    const response = await axios.get(`${API_URL}/empleados`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener empleados:", error);
    return [];
  }
}

export async function fetchTipoCliente(): Promise<TipoCliente[]> {
  try {
    const response = await axios.get(`${API_URL}/tipo_clientes`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener tipos de clientes:", error);
    return [];
  }
}

export async function fetchCargos(): Promise<Cargo[]> {
  try {
    const response = await axios.get(`${API_URL}/cargos`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener tipos de empleados:", error);
    return [];
  }
}

export async function getMovie(pelicula_id: number): Promise<Movie | null> {
  try {
    const response = await axios.post(`${API_URL}/detalle_pelicula`, {
      pelicula_id: pelicula_id,
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener la película:", error);
    return null;
  }
}

export async function getFunciones(pelicula_id: number): Promise<Funciones[]> {
  try {
    const response = await axios.post(`${API_URL}/funciones_por_pelicula`, {
      pelicula_id: pelicula_id,
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener las funciones:", error);
    return [];
  }
}

export async function getAsientos(funcion_id: number): Promise<Seat[]> {
  try {
    const response = await axios.post(`${API_URL}/asientos_disponibles`, {
      funcion_id: funcion_id,
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener las funciones:", error);
    return [];
  }
}

export async function getSnacks(): Promise<Snack[]> {
  try {
    const response = await axios.get(`${API_URL}/snacks`);
    return response.data.map((movie: any) => ({
      ...movie,
      imagen: "https://via.placeholder.com/300x450?text=Sin+Imagen",
    }));
  } catch (error) {
    console.error("Error al obtener snacks:", error);
    return [];
  }
}

export async function getEmpleado(
  empleado_id: string
): Promise<Empleado | null> {
  try {
    const response = await axios.post(
      `${API_URL}/consultar_empleado_documento`,
      {
        documento: empleado_id,
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error al obtener el empleado:", error);
    return null;
  }
}

export async function getClient(client_id: string): Promise<Client | null> {
  try {
    const response = await axios.post(
      `${API_URL}/consultar_cliente_documento`,
      {
        documento: client_id,
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error al obtener el cliente:", error);
    return null;
  }
}

export async function getCajero(empleado_id: string): Promise<Empleado | null> {
  try {
    const response = await axios.post(`${API_URL}/get_cajero`, {
      documento: empleado_id,
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener el cajero:", error);
    return null;
  }
}

export async function createClient(data: {
  persona: Persona;
  id_tipo_cliente: number;
  descuento_personalizado?: number;
  observaciones_personalizadas?: string;
}) {
  try {
    const response = await axios.post(`${API_URL}/registrar_cliente`, {
      persona: {
        nombre: data.persona.nombre,
        apellido: data.persona.apellido,
        documento: data.persona.documento,
        email: data.persona.email,
        telefono: data.persona.telefono,
        fecha_nacimiento: data.persona.fecha_nacimiento,
      },
      id_tipo_cliente: data.id_tipo_cliente,
      descuento: data.descuento_personalizado ?? 0.0,
      observacion: data.observaciones_personalizadas ?? "",
    });
    return response.data;
  } catch (error) {
    console.error("Error al registrar o actualizar cliente:", error);
    throw error;
  }
}

export async function editClient(data: {
  id_persona: number;
  nombre: string;
  apellido: string;
  documento: string;
  email: string;
  telefono: string;
  fecha_nacimiento: string;
  id_tipo_cliente: number;
  descuento_personalizado?: number;
  observaciones_personalizadas?: string;
}) {
  try {
    const response = await axios.post(`${API_URL}/actualizar_cliente`, {
      id_persona: data.id_persona,
      nombre: data.nombre,
      apellido: data.apellido,
      documento: data.documento,
      email: data.email,
      telefono: data.telefono,
      fecha_nacimiento: data.fecha_nacimiento,
      id_tipo_cliente: data.id_tipo_cliente,
      descuento_personalizado: data.descuento_personalizado ?? 0.0,
      observacion: data.observaciones_personalizadas ?? "",
    });
    return response.data;
  } catch (error) {
    console.error("Error al registrar o actualizar cliente:", error);
    throw error;
  }
}

export async function eliminarEmpleado(id_persona: number) {
  try {
    const response = await axios.delete(`${API_URL}/eliminar_empleado`, {
      params: { id_persona },
    });
    return response.data;
  } catch (error) {
    console.error("Error al eliminar empleado:", error);
    throw error;
  }
}

export async function createEmpleado(data: {
  persona: Persona;
  id_cargo: number;
  salario: number;
  horario: string;
  departamento?: string;
}) {
  try {
    const response = await axios.post(`${API_URL}/crear_empleado`, {
      persona: {
        nombre: data.persona.nombre,
        apellido: data.persona.apellido,
        documento: data.persona.documento,
        email: data.persona.email,
        telefono: data.persona.telefono,
        fecha_nacimiento: data.persona.fecha_nacimiento,
      },
      id_cargo: data.id_cargo,
      salario: data.salario,
      horario: data.horario,
      departamento: data.departamento ?? "",
    });
    return response.data;
  } catch (error) {
    console.error("Error al registrar o actualizar empleado:", error);
    throw error;
  }
}

export async function editEmpleado(data: {
  id_persona: number;
  persona: Persona;
  id_cargo: number;
  salario: number;
  horario: string;
  departamento?: string;
}) {
  try {
    const response = await axios.post(`${API_URL}/actualizar_empleado`, {
      id_persona: data.id_persona,
      persona: {
        nombre: data.persona.nombre,
        apellido: data.persona.apellido,
        documento: data.persona.documento,
        email: data.persona.email,
        telefono: data.persona.telefono,
        fecha_nacimiento: data.persona.fecha_nacimiento,
      },
      id_cargo: data.id_cargo,
      salario: data.salario,
      horario: data.horario,
      departamento: data.departamento ?? "",
    });
    return response.data;
  } catch (error) {
    console.error("Error al registrar o actualizar empleado:", error);
    throw error;
  }
}
