import axios from "axios";
import { Movie, Funciones, Seat } from "../types/movie";
import { Snack } from "../types/snack";
import { Client, Empleado } from "@/types/client";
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
