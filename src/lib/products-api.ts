import { Product } from '../types/products';
import { API_BASE } from './api-config';
export type { Product };

export const productsApi = {
  async findAll(search?: string): Promise<Product[]> {
    const url = search
      ? `${API_BASE}/products?search=${encodeURIComponent(search)}`
      : `${API_BASE}/products`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },

  async findOne(id: string): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/${id}`);
    if (!res.ok) throw new Error('Failed to fetch product');
    return res.json();
  },

  async findByCode(code: string): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/code/${code}`);
    if (!res.ok) throw new Error('Failed to fetch product by code');
    return res.json();
  },

  async create(data: Omit<Product, '_id'>): Promise<Product> {
    const res = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create product');
    return res.json();
  },

  async update(id: string, data: Partial<Product>): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update product');
    return res.json();
  },

  async remove(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete product');
  },

  async getStock(): Promise<{ totalProducts: number; totalValue: number; lowStock: Product[] }> {
    const res = await fetch(`${API_BASE}/products/stock`);
    if (!res.ok) throw new Error('Failed to fetch stock data');
    return res.json();
  },
};