export interface Product {
  _id?: string;
  name: string;
  code?: string;
  description?: string;
  unit?: string;
  quantityOnHand?: number;
  reservedQty?: number;
  reorderLevel?: number;
  price?: number;
  supplier?: string;
  supplierName?: string;
}