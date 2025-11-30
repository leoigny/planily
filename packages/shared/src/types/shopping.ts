import type { ShoppingCategory } from '../constants/shopping.js';

export interface ShoppingList {
  id: string;
  familyId: string | null;
  userId: string;
  name: string;
  isShared: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ShoppingItem {
  id: string;
  listId: string;
  title: string;
  quantity: string | null;
  note: string | null;
  category: ShoppingCategory;
  checked: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateShoppingListDto {
  userId: string;
  familyId?: string | null;
  name: string;
  isShared: boolean;
}

export interface UpdateShoppingListDto {
  name?: string;
  isShared?: boolean;
}

export interface CreateShoppingItemDto {
  listId: string;
  title: string;
  quantity?: string | null;
  note?: string | null;
  category: ShoppingCategory;
}

export interface UpdateShoppingItemDto {
  title?: string;
  quantity?: string | null;
  note?: string | null;
  category?: ShoppingCategory;
  checked?: boolean;
}
