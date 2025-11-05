class ApiClient {
  private baseURL: string;
  private defaultHeaders: HeadersInit;

  /**
   * Constructor del cliente
   * @param baseURL - URL base de la API (ej: 'https://api.unsplash.com')
   * @param defaultHeaders - Headers que se enviarán en TODAS las peticiones
   */
  constructor(baseURL: string, defaultHeaders: HeadersInit = {}) {
    this.baseURL = baseURL;
    this.defaultHeaders = defaultHeaders;
  }

  /**
   * Método GET
   *
   * @param endpoint - Ruta del endpoint (ej: '/photos')
   * @param params - Query parameters opcionales (ej: { page: 1, per_page: 10 })
   * @returns Promise con los datos tipados
   *
   * Ejemplo de uso:
   * const photos = await client.get<Photo[]>('/photos', { page: 1 })
   */
  async get<T>(
    endpoint: string,
    params?: Record<string, string | number | boolean>
  ): Promise<T> {
    // 1. Construir la URL completa
    const url = new URL(endpoint, this.baseURL);

    // 2. Agregar query params si existen
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, String(value));
      });
    }

    try {
      // 3. Hacer la petición
      const response = await fetch(url.toString(), {
        method: "GET",
        headers: this.defaultHeaders,
      });

      // 4. Verificar si la respuesta es exitosa (status 200-299)
      if (!response.ok) {
        // Lanzar error con información útil
        throw new Error(
          `HTTP Error ${response.status}: ${response.statusText}`
        );
      }

      // 5. Parsear y retornar el JSON
      const data = await response.json();
      return data as T;
    } catch (error) {
      // 6. Log del error y re-lanzarlo para que lo maneje el componente
      console.error("❌ API Error:", error);
      throw error;
    }
  }
}

export default ApiClient;
