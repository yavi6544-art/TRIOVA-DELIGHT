/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  nameEn: string;
  nameHi: string;
  price: number;
  category: string;
  imageUrl?: string;
  description?: string;
  createdAt?: string | Date;
}

export interface Category {
  id: string;
  nameHi: string;
  nameEn: string;
  iconName: string; // Used to map to Lucide icons dynamically
  colorTheme: string; // Theme color classes
}

export interface CartItem {
  product: Product;
  quantity: number;
  customDetails?: {
    printType?: 'bw' | 'color';
    totalPages?: number;
    fileUrl?: string;
  };
}

export interface PrintJobState {
  printType: 'bw' | 'color';
  totalPages: number;
  fileUrl: string;
}
