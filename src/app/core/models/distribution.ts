import { Beneficiary } from './beneficiary';
import { User } from './user';
import { FoodItem } from './food-item';

export interface Distribution {
  idDistribution?: number;
  distributionCode?: string;
  beneficiary?: Beneficiary | number;
  distributionDate: Date | string;
  deliveredBy?: User | number;
  observations?: string;
  status?: 'PENDIENTE' | 'ENTREGADA' | 'CANCELADA';
  details?: DistributionDetail[];
  createdAt?: string;
  updatedAt?: string;
}

export interface DistributionDetail {
  idDistributionDetail?: number;
  foodItem?: FoodItem | number;
  quantity: number;
  batchNumber?: string;
  observations?: string;
}
