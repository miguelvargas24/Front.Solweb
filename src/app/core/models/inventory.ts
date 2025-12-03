import { FoodItem } from './food-item';
import { Donor } from './donor';

export interface Inventory {
  idInventory?: number;
  foodItem: FoodItem;
  batchNumber: string;
  currentQuantity: number;
  initialQuantity: number;
  expirationDate: string;
  entryDate: string;
  lastMovementDate: string;
  donor?: Donor;
  location?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
