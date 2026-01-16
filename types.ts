
export type TransactionType = 'revenu' | 'depense';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  montant: number;
  type: TransactionType;
  created_at?: string;
  updated_at?: string;
}

export interface SupabaseConfig {
  url: string;
  key: string;
}

export interface DashboardStats {
  chiffreAffaires: number;
  revenusTotaux: number;
  depensesTotales: number;
  beneficeNet: number;
  margeBeneficiaire: number;
}
