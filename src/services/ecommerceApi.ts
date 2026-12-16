import type { NewProductPayload, Product } from "../types/product";

const BASE_URL = "https://devsapihub.com/api-ecommerce";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Error en la API (${response.status}): ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

export async function getAllProducts(): Promise<Product[]> {
  return handleResponse<Product[]>(await fetch(BASE_URL));
}

export async function getProductById(id: number | string): Promise<Product> {
  return handleResponse<Product>(await fetch(`${BASE_URL}/product/${id}`));
}

export async function getProductsByStyle(style: string): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/style/${encodeURIComponent(style)}`);

  // La API devuelve 404 cuando no hay coincidencias para el estilo
  if (response.status === 404) {
    return [];
  }

  return handleResponse<Product[]>(response);
}

export async function createProduct(payload: NewProductPayload): Promise<Product> {
  return handleResponse<Product>(
    await fetch(`${BASE_URL}/product`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  );
}

export async function updateProduct(id: number, payload: Product): Promise<Product> {
  return handleResponse<Product>(
    await fetch(`${BASE_URL}/product/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  );
}

export async function deleteProduct(id: number): Promise<void> {
  await handleResponse<unknown>(
    await fetch(`${BASE_URL}/product/${id}`, {
      method: "DELETE",
    })
  );
}