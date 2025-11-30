import type { ShoppingCategory } from '../../constants/shopping.js';
import type { ShoppingItem } from '../../types/shopping.js';

const CATEGORY_ORDER: Record<ShoppingCategory, number> = {
  food: 1,
  drinks: 2,
  household_chemicals: 3,
  household_goods: 4,
  cosmetics_hygiene: 5,
  electronics: 6,
  clothing_shoes: 7,
  health_pharmacy: 8,
  kids: 9,
  other: 10,
};

export function sortShoppingItems(items: ShoppingItem[]): ShoppingItem[] {
  return [...items].sort((a, b) => {
    const categoryDiff = CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category];

    if (categoryDiff !== 0) return categoryDiff;

    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });
}
