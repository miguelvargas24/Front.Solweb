export interface FoodItem {
  idFoodItem?: number;
  name: string;
  description?: string;
  unitOfMeasure: 'KG' | 'LT' | 'UN';
  category: 'GRANOS' | 'ENLATADOS' | 'LACTEOS' | 'ACEITES' | 'CARNES' | 'VERDURAS' | 'FRUTAS' | 'BEBIDAS' | 'OTROS';
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
