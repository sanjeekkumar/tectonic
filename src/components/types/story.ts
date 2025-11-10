export interface Ingredient {
  id: string;
  name: string;
  image: string;
  calories: number;
  protein: number;
  carbs: number;
  allergens?: string[];
  price: number;
  quantity: number;
  canRemove: boolean;
  substitutions?: string[];
}

export interface Hotspot {
  id: string;
  ingredientId: string;
  x: number; // percentage
  y: number; // percentage
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  hotspots: Hotspot[];
  duration: number; // seconds
}

export interface DishStory {
  id: string;
  dishName: string;
  basePrice: number;
  restaurantName: string;
  media: MediaItem[];
  ingredients: Ingredient[];
}

export interface CartItem {
  dishId: string;
  dishName: string;
  customizations: Record<string, number>; // ingredientId -> quantity
  modifications: number;
  price: number;
}
