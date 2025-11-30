export const SHOPPING_CATEGORIES = [
  'food',
  'drinks',
  'household_chemicals',
  'household_goods',
  'cosmetics_hygiene',
  'electronics',
  'clothing_shoes',
  'health_pharmacy',
  'kids',
  'other',
] as const;

export type ShoppingCategory = (typeof SHOPPING_CATEGORIES)[number];

export const SHOPPING_CATEGORY_LABELS: Record<ShoppingCategory, { en: string; ru: string }> = {
  food: { en: 'Food', ru: 'Продукты питания' },
  drinks: { en: 'Drinks', ru: 'Напитки' },
  household_chemicals: { en: 'Household Chemicals', ru: 'Бытовая химия' },
  household_goods: { en: 'Household Goods', ru: 'Товары для дома' },
  cosmetics_hygiene: { en: 'Cosmetics & Hygiene', ru: 'Косметика и гигиена' },
  electronics: { en: 'Electronics', ru: 'Электроника' },
  clothing_shoes: { en: 'Clothing & Shoes', ru: 'Одежда и обувь' },
  health_pharmacy: { en: 'Health & Pharmacy', ru: 'Здоровье и аптека' },
  kids: { en: 'Kids', ru: 'Для детей' },
  other: { en: 'Other', ru: 'Другое' },
} as const;
