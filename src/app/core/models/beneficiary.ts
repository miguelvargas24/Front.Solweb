export interface Beneficiary {
  idBeneficiary?: number;
  type: 'PERSONA_NATURAL' | 'ASOCIACION';
  documentNumber: string;
  name: string;
  address?: string;
  phone?: string;
  email?: string;
  representativeName?: string;
  description?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
