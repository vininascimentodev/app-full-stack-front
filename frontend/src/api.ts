import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export type Product = {
  _id: string;
  name: string;
  description?: string;
  category?: string;
  quantity: number;
  minimumStock: number;
  price: number;
  createdAt?: string;
  updatedAt?: string;
};
export type ProductPayload = Omit<Product, '_id' | 'createdAt' | 'updatedAt'>;

export const productsApi = {
  list: async (search = '') => (await api.get<Product[]>('/products', { params: search ? { search } : {} })).data,
  create: async (payload: ProductPayload) => (await api.post<Product>('/products', payload)).data,
  update: async (id: string, payload: ProductPayload) => (await api.put<Product>(`/products/${id}`, payload)).data,
  remove: async (id: string) => (await api.delete(`/products/${id}`)).data,
};
