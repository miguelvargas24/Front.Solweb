import { Donor } from './donor';
import { User } from './user';
import { FoodItem } from './food-item';

export interface Donation {
  idDonation?: number;
  donationCode?: string;
  donor?: Donor | number;
  donationDate: Date | string;
  receivedBy?: User | number;
  observations?: string;
  status?: 'PENDIENTE' | 'RECIBIDA' | 'CANCELADA';
  details?: DonationDetail[];
  createdAt?: string;
  updatedAt?: string;
}

export interface DonationDetail {
  idDonationDetail?: number;
  foodItem?: FoodItem | number;
  quantity: number;
  batchNumber?: string;
  expirationDate?: Date | string;
  observations?: string;
}
