export interface Supplier {
  _id?: string;
  name: string;
  email?: string;
  phone?: string;
  trn?: string;
  address?: string;
  city?: string;
  country?: string;
  paymentTerms?: string;
  isActive?: boolean;
}