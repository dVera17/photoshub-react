import ApiClient from "./api";
import type {
  UnsplashPhoto,
  UnsplashSearchResponse,
} from "../types/photo.types";

// Configuración base de Unsplash
const UNSPLASH_BASE_URL = "https://api.unsplash.com";
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNPLASH_ACCESS_KEY;

// Validar que la API key existe
if (!UNSPLASH_ACCESS_KEY) {
  throw new Error("❌ VITE_UNPLASH_ACCESS_KEY no está definida en .env");
}

// Crear instancia del cliente con configuración de Unsplash
const unsplashClient = new ApiClient(UNSPLASH_BASE_URL, {
  Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
  "Content-Type": "application/json",
});

/**
 * Obtener lista de fotos (feed principal)
 *
 * Endpoint: GET /photos
 * Docs: https://unsplash.com/documentation#list-photos
 *
 * @param page - Número de página (empieza en 1)
 * @param perPage - Cantidad de fotos por página (max: 30)
 * @returns Array de fotos
 *
 * Ejemplo:
 * const photos = await getPhotos(1, 12) // Página 1, 12 fotos
 */
export const getPhotos = async (
  page: number = 1,
  perPage: number = 12
): Promise<UnsplashPhoto[]> => {
  return unsplashClient.get<UnsplashPhoto[]>("/photos", {
    page,
    per_page: perPage,
  });
};

/**
 * Buscar fotos por término de búsqueda
 *
 * Endpoint: GET /search/photos
 * Docs: https://unsplash.com/documentation#search-photos
 *
 * @param query - Término de búsqueda (ej: 'nature', 'cats')
 * @param page - Número de página
 * @param perPage - Resultados por página
 * @returns Objeto con resultados, total y páginas
 *
 * Ejemplo:
 * const result = await searchPhotos('mountains', 1, 12)
 * console.log(result.total) // 1500 resultados
 * console.log(result.results) // Array de 12 fotos
 */
export const searchPhotos = async (
  query: string,
  page: number = 1,
  perPage: number = 12
): Promise<UnsplashSearchResponse> => {
  // Validar que el query no esté vacío
  if (!query.trim()) {
    throw new Error("El término de búsqueda no puede estar vacío");
  }

  return unsplashClient.get<UnsplashSearchResponse>("/search/photos", {
    query: query.trim(),
    page,
    per_page: perPage,
  });
};

// NOTA: Podemos agregar más funciones después:
// - getPhotoById(id: string) - Para ver detalles de una foto
// - getRandomPhoto() - Foto aleatoria
// - trackDownload(downloadLocation: string) - Analytics de descarga
