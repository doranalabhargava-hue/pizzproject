export interface Pizza {
  id: string;
  type: 'veg' | 'nonveg';
  price: number;
  name: string;
  image: string;
  description: string;
  ingredients: string[];
  topping: string[];
}

export interface Ingredient {
  id: number;
  tname: string;
  price: number;
  image: string;
}

export interface CartItem {
  key: string;
  id: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  customizations: string[];
}
