import axios from "axios";
import { Movie, Funciones, Seat } from "../types/movie";
import { Snack } from "../types/snack";
import { Client, Empleado, TipoCliente } from "@/types/client";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchMovies(): Promise<Movie[]> {
  try {
    const response = await axios.get(`${API_URL}/peliculas`);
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

export async function fetchTipoCliente(): Promise<TipoCliente[]> {
  try {
    const response = await axios.get(`${API_URL}/tipo_clientes`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener tipos de clientes:", error);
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

export async function gesClient(data: {
  id_persona?: number;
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
    const response = await axios.post(`${API_URL}/registrar_cliente`, {
      id_persona: data.id_persona,
      nombre: data.nombre,
      apellido: data.apellido,
      documento: data.documento,
      email: data.email,
      telefono: data.telefono,
      fecha_nacimiento: data.fecha_nacimiento,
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
