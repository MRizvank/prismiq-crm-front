import { API_BASE } from './api-config';
import type { InvoiceItem } from './invoices-api';

export interface PurchasePostItem {
  code: string;
  name: string;
  unit: string;
  qty: number;
  price: number;
  productId?: string;
  action?: 'created' | 'updated';
}

export interface PurchasePost {
  _id: string;
  postNumber: string;
  poId?: string;
  poNumber: string;
  supplierName: string;
  postedDate: string;
  notes?: string;
  postedBy?: string;
  totalAmount: number;
  items: PurchasePostItem[];
  createdAt?: string;
}

export interface PostPurchaseResult {
  purchasePost: PurchasePost;
  po: InvoiceItem;
  productsUpdated: number;
  productsCreated: number;
}

export const purchasePostsApi = {
  async findAll(): Promise<PurchasePost[]> {
    const res = await fetch(`${API_BASE}/purchase-posts`);
    if (!res.ok) throw new Error('Failed to fetch purchase posts');
    return res.json();
  },

  async postPo(payload: {
    poIdOrNo: string;
    notes?: string;
    postedBy?: string;
  }): Promise<PostPurchaseResult> {
    const res = await fetch(`${API_BASE}/purchase-posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      const msg = Array.isArray(errBody.message)
        ? errBody.message.join(', ')
        : errBody.message || 'Failed to post Purchase Order to warehouse';
      throw new Error(msg);
    }
    return res.json();
  },
};
