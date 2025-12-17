export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Invoice {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  customerName?: string;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  POS = 'POS',
  INVENTORY = 'INVENTORY',
  HISTORY = 'HISTORY'
}

export interface AIParseResult {
  name: string;
  price: number;
  category: string;
  stock: number;
}