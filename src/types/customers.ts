export interface Customer {
  _id?: string;
  name: string;
  code?: string;
  email?: string;
  phone?: string;
  trn?: string;
  address?: string;
  city?: string;
  country?: string;
  paymentTerms?: string;
  isActive?: boolean;
  balance?: number;
}