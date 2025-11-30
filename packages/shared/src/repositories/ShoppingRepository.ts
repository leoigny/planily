import type {
  CreateShoppingItemDto,
  CreateShoppingListDto,
  ShoppingItem,
  ShoppingList,
  UpdateShoppingItemDto,
  UpdateShoppingListDto,
} from '../types/shopping.js';

export interface ShoppingRepository {
  getAllLists(userId: string): Promise<ShoppingList[]>;
  getListById(id: string): Promise<ShoppingList | null>;
  getSharedLists(familyId: string): Promise<ShoppingList[]>;
  createList(dto: CreateShoppingListDto): Promise<ShoppingList>;
  updateList(id: string, dto: UpdateShoppingListDto): Promise<ShoppingList>;
  deleteList(id: string): Promise<void>;

  getItems(listId: string): Promise<ShoppingItem[]>;
  getItemById(id: string): Promise<ShoppingItem | null>;
  createItem(dto: CreateShoppingItemDto): Promise<ShoppingItem>;
  updateItem(id: string, dto: UpdateShoppingItemDto): Promise<ShoppingItem>;
  deleteItem(id: string): Promise<void>;

  subscribeToList(listId: string, callback: (items: ShoppingItem[]) => void): () => void;
}
